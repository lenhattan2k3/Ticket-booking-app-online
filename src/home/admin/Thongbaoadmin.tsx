import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import firestore from '@react-native-firebase/firestore';

interface Booking {
  id: string;
  company: string;
  imageUrl?: string;
  createdAt: any;
  date: string;
  destination: string;
  pickup: string;
  seats: number;
  time: string;
  tripId: string;
  status?: string; // confirmed or cancelled (we add 'cancelled' status in state)
}

const notifications = [
  { id: '1', title: '🔧 Hệ thống sẽ bảo trì vào lúc 23h .' },
  { id: '2', title: '🚌 Chuyến xe mới đã được thêm vào hệ thống qua 🆘 : 0563639355.' },
  { id: '3', title: '⚠️ Bài viết "Khuyến mãi 50%" bị người dùng báo cáo.' },
];

const Thongbaoadmin = () => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = firestore()
      .collection('booking')
      .orderBy('createdAt', 'desc')
      .onSnapshot(
        (querySnapshot) => {
          const list: Booking[] = [];
          querySnapshot.forEach((doc) => {
            const data = doc.data();
            list.push({
              id: doc.id,
              company: data.company,
              imageUrl: data.imageUrl,
              createdAt: data.createdAt,
              date: data.date,
              destination: data.destination,
              pickup: data.pickup,
              seats: data.seats,
              time: data.time,
              tripId: data.tripId,
              status: data.status,
            });
          });
          setBookings(list);
          setLoading(false);
        },
        (error) => {
          console.error(error);
          setLoading(false);
        }
      );

    return () => unsubscribe();
  }, []);

  const handleConfirm = (bookingId: string) => {
    Alert.alert(
      'Xác nhận',
      `Bạn có chắc chắn xác nhận booking này không?`,
      [
        {
          text: 'Hủy',
          style: 'cancel',
          onPress: () => {
            // Cập nhật status thành "cancelled" trong state local (không lưu lên Firestore)
            setBookings((prev) =>
              prev.map((b) =>
                b.id === bookingId ? { ...b, status: 'cancelled' } : b
              )
            );
          },
        },
        {
          text: 'OK',
          onPress: async () => {
            try {
              await firestore()
                .collection('booking')
                .doc(bookingId)
                .update({ status: 'confirmed' });

              setBookings((prev) =>
                prev.map((b) =>
                  b.id === bookingId ? { ...b, status: 'confirmed' } : b
                )
              );
            } catch (error) {
              Alert.alert('Lỗi', 'Không thể xác nhận booking. Vui lòng thử lại.');
              console.error(error);
            }
          },
        },
      ],
      { cancelable: false }
    );
  };

  const renderBooking = ({ item }: { item: Booking }) => {
    const createdAtDate = item.createdAt?.toDate
      ? item.createdAt.toDate().toLocaleString()
      : '';

    // Hiển thị trạng thái theo item.status
    let statusDisplay;
    if (item.status === 'confirmed') {
      statusDisplay = (
        <View style={styles.confirmedLabelContainer}>
          <Text style={styles.confirmedLabel}>Đã xác nhận</Text>
        </View>
      );
    } else if (item.status === 'cancelled') {
      statusDisplay = (
        <View style={styles.cancelledLabelContainer}>
          <Text style={styles.cancelledLabel}>Đã hủy</Text>
        </View>
      );
    } else {
      statusDisplay = (
        <TouchableOpacity
          style={styles.confirmContainer}
          onPress={() => handleConfirm(item.id)}
          activeOpacity={0.7}
        >
          <Text style={styles.confirmText}>Xác nhận</Text>
        </TouchableOpacity>
      );
    }

    return (
      <View style={styles.bookingItem}>
        {statusDisplay}

        {item.imageUrl ? (
          <Image
            source={{ uri: item.imageUrl }}
            style={styles.bookingImage}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.bookingImage, styles.placeholderImage]}>
            <Text style={{ color: '#fff', fontWeight: '700' }}>No Image</Text>
          </View>
        )}
        <Text style={styles.bookingCompany}>{item.company}</Text>

        <View style={styles.infoRow}>
          <Text style={styles.fieldLabel}>Ngày tạo:</Text>
          <Text style={styles.fieldValue}>{createdAtDate}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.fieldLabel}>Ngày đi:</Text>
          <Text style={styles.fieldValue}>{item.date}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.fieldLabel}>Giờ đi:</Text>
          <Text style={styles.fieldValue}>{item.time}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.fieldLabel}>Điểm đón:</Text>
          <Text style={styles.fieldValue}>{item.pickup}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.fieldLabel}>Điểm đến:</Text>
          <Text style={styles.fieldValue}>{item.destination}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.fieldLabel}>Số ghế:</Text>
          <Text style={styles.fieldValue}>{item.seats}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.fieldLabel}>Mã chuyến:</Text>
          <Text style={styles.fieldValue}>{item.tripId}</Text>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔔 Thông báo từ hệ thống</Text>
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.notificationItem}>
            <Text style={styles.notificationText}>{item.title}</Text>
          </View>
        )}
      />

      <Text style={[styles.title, { marginTop: 30 }]}>📋 Danh sách booking</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#2962FF" style={{ marginTop: 20 }} />
      ) : bookings.length === 0 ? (
        <Text style={{ textAlign: 'center', marginTop: 20, color: '#555' }}>
          Không có booking nào.
        </Text>
      ) : (
        <FlatList
          data={bookings}
          keyExtractor={(item) => item.id}
          renderItem={renderBooking}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E3F2FD',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0D47A1',
    marginBottom: 15,
    textAlign: 'center',
  },
  notificationItem: {
    backgroundColor: '#BBDEFB',
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: '#0D47A1',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  notificationText: {
    fontSize: 16,
    color: '#0D47A1',
  },
  bookingItem: {
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 25,
    marginBottom: 18,
    shadowColor: '#2A4365',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
    position: 'relative',
  },
  bookingImage: {
    width: 90,
    height: 90,
    borderRadius: 35,
    alignSelf: 'center',
    marginBottom: 15,
    backgroundColor: '#BBDEFB',
  },
  placeholderImage: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookingCompany: {
    fontWeight: '800',
    fontSize: 22,
    color: '#0D47A1',
    marginBottom: 18,
    textAlign: 'center',
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 8,
    justifyContent: 'space-between',
  },
  fieldLabel: {
    fontWeight: '700',
    color: '#2962FF',
    fontSize: 16,
  },
  fieldValue: {
    fontWeight: '600',
    color: '#2E3B55',
    fontSize: 16,
  },
  confirmContainer: {
    position: 'absolute',
    top: 15,
    right: 15,
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#2962FF',
    borderRadius: 30,
    zIndex: 100,
  },
  confirmText: {
    color: 'white',
    fontWeight: '700',
  },
  confirmedLabelContainer: {
    position: 'absolute',
    top: 15,
    right: 15,
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#2E7D32',
    borderRadius: 30,
    zIndex: 100,
  },
  confirmedLabel: {
    color: 'white',
    fontWeight: '700',
  },
  cancelledLabelContainer: {
    position: 'absolute',
    top: 15,
    right: 15,
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#D32F2F',
    borderRadius: 30,
    zIndex: 100,
  },
  cancelledLabel: {
    color: 'white',
    fontWeight: '700',
  },
});

export default Thongbaoadmin;
