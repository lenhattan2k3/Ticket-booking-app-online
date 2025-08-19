import React, { useLayoutEffect, useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  FlatList,
  RefreshControl,
  Image,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Modal,
  ScrollView,
} from 'react-native';
import { TabView, TabBar } from 'react-native-tab-view';
import { useNavigation } from '@react-navigation/native';
import firestore from '@react-native-firebase/firestore';

const windowWidth = Dimensions.get('window').width;

const EmptyView = ({ message }: { message: string }) => (
  <View style={styles.emptyContainer}>
    <View style={styles.iconPlaceholder}>
      <Text style={{ fontSize: 80, color: '#4A90E2' }}>🚌</Text>
    </View>
    <Text style={styles.emptyTitle}>🆘 Bạn chưa có vé nào</Text>
    <Text style={styles.emptyDesc}>{message}</Text>
  </View>
);

const BookingItem = ({
  item,
  onSelect,
  selectedId,
}: {
  item: any;
  onSelect: (id: string) => void;
  selectedId: string | null;
}) => {
  const createdAtString = item.createdAt
    ? item.createdAt.toDate().toLocaleString('vi-VN', {
        timeZone: 'Asia/Ho_Chi_Minh',
      })
    : 'Không có dữ liệu';

  const isSelected = selectedId === item.id;

  return (
    <TouchableOpacity
      style={[styles.bookingItem, isSelected && styles.bookingItemSelected]}
      onPress={() => onSelect(item.id)}
      activeOpacity={0.8}
    >
      {(item.cimageUrl || item.imageUrl) && (
        <Image
          source={{ uri: item.cimageUrl || item.imageUrl }}
          style={styles.image}
          resizeMode="cover"
        />
      )}
      <Text style={styles.bookingTitle}>{item.company || 'Không rõ'}</Text>
      <View style={styles.row}>
        <Text style={styles.label}>📍Điểm đón:</Text>
        <Text style={styles.value}>{item.pickup || 'Không có dữ liệu'}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>📍Điểm đến:</Text>
        <Text style={styles.value}>{item.destination || 'Không có dữ liệu'}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>🗓️ Ngày đi:</Text>
        <Text style={styles.value}>
          {item.date || 'Không có dữ liệu'} - {item.time || 'Không có dữ liệu'}
        </Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>💺Ghế:</Text>
        <Text style={styles.value}>{item.seats?.join(', ') || 'Không có dữ liệu'}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>🪪Mã chuyến:</Text>
        <Text style={styles.value}>{item.tripId || 'Không có dữ liệu'}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Thời gian đặt:</Text>
        <Text style={styles.value}>{createdAtString}</Text>
      </View>
    </TouchableOpacity>
  );
};

function useBookings() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    const unsubscribe = firestore()
      .collection('booking')
      .orderBy('createdAt', 'desc')
      .onSnapshot(
        snapshot => {
          const list = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
          }));
          setBookings(list);
          setLoading(false);
          setError(null);
          setRefreshing(false);
        },
        err => {
          console.error('Lỗi load booking:', err.message);
          setError('Không thể tải dữ liệu. Vui lòng thử lại.');
          setLoading(false);
          setRefreshing(false);
        }
      );

    return () => unsubscribe();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  return { bookings, loading, error, refreshing, onRefresh };
}

const BookingListByStatus = ({
  statusFilter,
  emptyMessage,
  onSelectBooking,
  selectedId,
}: {
  statusFilter: string | null;
  emptyMessage: string;
  onSelectBooking: (id: string) => void;
  selectedId: string | null;
}) => {
  const { bookings, loading, error, refreshing, onRefresh } = useBookings();

  const filteredBookings = statusFilter
    ? bookings.filter(b => b.status === statusFilter)
    : bookings;

  if (loading)
    return <Text style={styles.statusText}>Đang tải dữ liệu...</Text>;

  if (error)
    return (
      <Text style={[styles.statusText, { color: '#D32F2F' }]}>{error}</Text>
    );

  if (filteredBookings.length === 0) {
    return <EmptyView message={emptyMessage} />;
  }

  return (
    <FlatList
      data={filteredBookings}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <BookingItem
          item={item}
          onSelect={onSelectBooking}
          selectedId={selectedId}
        />
      )}
      contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#2962FF']} />
      }
      showsVerticalScrollIndicator={false}
    />
  );
};

const Vecuatoi = () => {
  const navigation = useNavigation();
  const [index, setIndex] = useState(0);
  const [selectedBookingId, setSelectedBookingId] = useState<string | null>(null);
  const [loadingUpdate, setLoadingUpdate] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const [routes] = useState([
    { key: 'tatCa', title: 'Tất cả vé' },
    { key: 'daDi', title: 'Đã đi' },
    { key: 'huyChuyen', title: 'Hủy chuyến' },
  ]);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: '🎫 Vé của tôi',
      headerStyle: { backgroundColor: '#3b82f6' },
      headerTintColor: '#fff',
      headerTitleStyle: { fontWeight: '700' },
    });
  }, [navigation]);

  const onSelectBooking = (id: string) => {
    setSelectedBookingId(prev => (prev === id ? null : id));
  };

  const updateStatus = async (newStatus: string) => {
    if (!selectedBookingId) {
      Alert.alert('Thông báo', 'Vui lòng chọn vé trước khi cập nhật.');
      return;
    }
    setLoadingUpdate(true);
    try {
      await firestore().collection('booking').doc(selectedBookingId).update({
        status: newStatus,
      });
      Alert.alert('Thông báo', 'Cập nhật trạng thái thành công.');
      setSelectedBookingId(null);
      if (newStatus === 'done') setIndex(1);
      else if (newStatus === 'canceled') setIndex(2);
    } catch (error) {
      console.error('Lỗi cập nhật trạng thái:', error);
      Alert.alert('Thông báo', 'Cập nhật trạng thái thất bại. Vui lòng thử lại.');
    } finally {
      setLoadingUpdate(false);
    }
  };

  const handlePayment = () => {
    if (!selectedBookingId) {
      Alert.alert('Thông báo', 'Vui lòng chọn vé để thanh toán.');
      return;
    }
    setShowPaymentModal(true);
  };

  const renderScene = ({ route }: { route: { key: string } }) => {
    switch (route.key) {
      case 'tatCa':
        return (
          <BookingListByStatus
            statusFilter={null}
            emptyMessage="Bạn chưa có vé nào. Hãy thử đặt vé ngay!"
            onSelectBooking={onSelectBooking}
            selectedId={selectedBookingId}
          />
        );
      case 'daDi':
        return (
          <BookingListByStatus
            statusFilter="done"
            emptyMessage="Bạn chưa có vé nào đã đi."
            onSelectBooking={onSelectBooking}
            selectedId={selectedBookingId}
          />
        );
      case 'huyChuyen':
        return (
          <BookingListByStatus
            statusFilter="canceled"
            emptyMessage="Bạn chưa có vé nào bị hủy."
            onSelectBooking={onSelectBooking}
            selectedId={selectedBookingId}
          />
        );
      default:
        return null;
    }
  };

  const renderTabBar = (props: any) => (
    <TabBar
      {...props}
      indicatorStyle={styles.tabIndicator}
      style={styles.tabBar}
      labelStyle={styles.tabLabel}
      activeColor="#2962FF"
      inactiveColor="#666"
      pressColor="#E3F2FD"
    />
  );

  return (
    <View style={styles.container}>
      <TabView
        navigationState={{ index, routes }}
        renderScene={renderScene}
        onIndexChange={setIndex}
        initialLayout={{ width: windowWidth }}
        renderTabBar={renderTabBar}
        style={styles.tabView}
      />

      {selectedBookingId && (
        <View style={styles.actionButtonsContainer}>
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: '#FF5252' }]}
            onPress={() => updateStatus('canceled')}
            disabled={loadingUpdate}
            activeOpacity={0.8}
          >
            {loadingUpdate ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text style={styles.actionButtonText}>❌ Hủy vé</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: '#2e7d32' }]}
            onPress={() => updateStatus('done')}
            disabled={loadingUpdate}
            activeOpacity={0.8}
          >
            {loadingUpdate ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text style={styles.actionButtonText}>✔ Đã đi</Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: '#2962FF' }]}
            onPress={handlePayment}
            disabled={loadingUpdate}
            activeOpacity={0.8}
          >
            <Text style={styles.actionButtonText}>💳 Thanh toán</Text>
          </TouchableOpacity>
        </View>
      )}

      <Modal
        visible={showPaymentModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowPaymentModal(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <ScrollView contentContainerStyle={{ padding: 20 }}>
              <Text style={styles.modalTitle}>🏦Thông tin chuyển khoản</Text>

              {/* Ví dụ thông tin chuyển khoản */}
              <Text style={styles.modalText}>💳 Ngân hàng: MBBANK</Text>
              <Text style={styles.modalText}>👨‍💼 Chủ tài khoản: Lê Nhật Tân </Text>
              <Text style={styles.modalText}> 🗂️ Số tài khoản: 0563639355</Text>
              <Text style={styles.modalText}> 💵 Giá Vé: 200.000VND</Text>
              <Text style={styles.modalText}>
               📤 Nội dung chuyển khoản: Thanh toán vé {selectedBookingId}
              </Text>


              {/* Mã QR mẫu - bạn thay bằng url thực tế hoặc tạo động */}
              <Image
  source={require('../../assets/images/QR_2.jpg')}  // ảnh trong thư mục dự án
  style={styles.qrImage}
  resizeMode="contain"
/>


              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setShowPaymentModal(false)}
                activeOpacity={0.7}
              >
                <Text style={styles.closeButtonText}>Đóng</Text>
              </TouchableOpacity>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default Vecuatoi;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  tabView: {
    flex: 1,
  },
  tabBar: {
    backgroundColor: '#fff',
  },
  tabLabel: {
    fontWeight: '700',
    fontSize: 16,
  },
  tabIndicator: {
    backgroundColor: '#2962FF',
    height: 3,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 80,
    paddingHorizontal: 20,
  },
  iconPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#E3F2FD',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2962FF',
  },
  emptyDesc: {
    fontSize: 16,
    marginTop: 6,
    color: '#555',
    textAlign: 'center',
  },
  bookingItem: {
    borderWidth: 1,
    borderColor: '#2962FF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    backgroundColor: '#E3F2FD',
  },
  bookingItemSelected: {
    borderColor: '#FF6F00',
    backgroundColor: '#FFF3E0',
  },
  image: {
    width: '100%',
    height: 180,
    borderRadius: 12,
    marginBottom: 12,
  },
  bookingTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
    color: '#003c8f',
  },
  row: {
    flexDirection: 'row',
    marginBottom: 6,
    flexWrap: 'wrap',
  },
  label: {
    fontWeight: '700',
    color: '#003c8f',
  },
  value: {
    color: '#444',
    marginLeft: 4,
    flexShrink: 1,
  },
  statusText: {
    marginTop: 40,
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    color: '#2962FF',
  },
  actionButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderTopWidth: 1,
    borderColor: '#eee',
    backgroundColor: '#f9f9f9',
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 5,
    paddingVertical: 12,
    borderRadius: 50,
    alignItems: 'center',
  },
  actionButtonText: {
    fontWeight: '700',
    fontSize: 14,
    color: '#fff',
  },

  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 12,
    maxHeight: '80%',
    elevation: 10,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
    color: '#2962FF',
  },
  modalText: {
    fontSize: 16,
    marginBottom: 8,
    color: '#333',
  },
  qrImage: {
    width: 200,
    height: 200,
    alignSelf: 'center',
    marginVertical: 12,
  },
  closeButton: {
    backgroundColor: '#2962FF',
    paddingVertical: 12,
    borderRadius: 50,
    marginTop: 16,
    alignItems: 'center',
  },
  closeButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
