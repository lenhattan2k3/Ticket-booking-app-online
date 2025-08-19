import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Modal,
  Alert,
  Image,
  StyleSheet,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import firestore from '@react-native-firebase/firestore';
import DateTimePicker from '@react-native-community/datetimepicker';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

type Trip = {
  id: string;
  company: string;
  pickup: string;
  destination: string;
  time: string;
  imageUrl?: string;
  
  
};

const provinces = [
  "An Giang", "Bà Rịa - Vũng Tàu", "Bạc Liêu", "Bắc Giang", "Bắc Kạn", "Bắc Ninh", "Bến Tre", "Bình Dương", "Bình Định", "Bình Phước",
  "Bình Thuận", "Cà Mau", "Cao Bằng", "Cần Thơ", "Đà Nẵng", "Đắk Lắk", "Đắk Nông", "Điện Biên", "Đồng Nai", "Đồng Tháp",
  "Gia Lai", "Hà Giang", "Hà Nam", "Hà Nội", "Hà Tĩnh", "Hải Dương", "Hải Phòng", "Hậu Giang", "Hòa Bình", "Hưng Yên",
  "Khánh Hòa", "Kiên Giang", "Kon Tum", "Lai Châu", "Lạng Sơn", "Lào Cai", "Lâm Đồng", "Long An", "Nam Định", "Nghệ An",
  "Ninh Bình", "Ninh Thuận", "Phú Thọ", "Phú Yên", "Quảng Bình", "Quảng Nam", "Quảng Ngãi", "Quảng Ninh", "Quảng Trị", "Sóc Trăng",
  "Sơn La", "Tây Ninh", "Thái Bình", "Thái Nguyên", "Thanh Hóa", "Thừa Thiên Huế", "Tiền Giang", "TP. Hồ Chí Minh", "Trà Vinh", "Tuyên Quang",
  "Vĩnh Long", "Vĩnh Phúc", "Yên Bái"
];

const ChuyenDiTab = () => {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [filteredTrips, setFilteredTrips] = useState<Trip[]>([]);
  const [pickupProvince, setPickupProvince] = useState(provinces[0]);
  const [destinationProvince, setDestinationProvince] = useState(provinces[1]);
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const [modalVisible, setModalVisible] = useState(false);
  const [selectedTrip, setSelectedTrip] = useState<Trip | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
  const [bookedSeats, setBookedSeats] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);

  // Load trips từ Firestore
  useEffect(() => {
    const unsubscribe = firestore()
      .collection('trips')
      .onSnapshot(snapshot => {
        const tripList: Trip[] = [];
        snapshot.forEach(doc => {
          const data = doc.data();
          tripList.push({
            id: doc.id,
            company: data.company,
            pickup: data.pickup,
            destination: data.destination,
            time: data.time,
            imageUrl: data.imageUrl || '',
          });
        });
        setTrips(tripList);
        setLoading(false);
      }, error => {
        console.error("Firebase trips error:", error);
        setLoading(false);
      });

    return () => unsubscribe();
  }, []);

  // Load vé đã đặt của chuyến khi mở modal
  useEffect(() => {
    if (!selectedTrip) {
      setBookedSeats([]);
      return;
    }
    const unsubscribe = firestore()
      .collection('booking')
      .where('tripId', '==', selectedTrip.id)
      .where('date', '==', date.toISOString().split('T')[0])
      .onSnapshot(snapshot => {
        let seats: number[] = [];
        snapshot.forEach(doc => {
          const data = doc.data();
          seats = seats.concat(data.seats);
        });
        setBookedSeats(seats);
      }, error => {
        console.error("Firebase booking error:", error);
      });

    return () => unsubscribe();
  }, [selectedTrip, date]);

  const handleSearch = () => {
    const results = trips.filter(
      trip =>
        trip.pickup === pickupProvince &&
        trip.destination === destinationProvince
    );
    setFilteredTrips(results);
  };

  const onChangeDate = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  const toggleSeat = (seatNumber: number) => {
    if (bookedSeats.includes(seatNumber)) {
      // Ghế đã được đặt rồi, không cho chọn
      return;
    }
    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatNumber));
    } else {
      if (selectedSeats.length < 5) {
        setSelectedSeats([...selectedSeats, seatNumber]);
      } else {
        Alert.alert('Chỉ được chọn tối đa 5 ghế!');
      }
    }
  };

  const handleConfirmBooking = async () => {
    if (!selectedTrip) return;
    if (selectedSeats.length === 0) {
      Alert.alert('Vui lòng chọn ít nhất 1 ghế');
      return;
    }
    const bookingData = {
      tripId: selectedTrip.id,
      company: selectedTrip.company,
      pickup: selectedTrip.pickup,
      destination: selectedTrip.destination,
      time: selectedTrip.time,
      date: date.toISOString().split('T')[0],
      seats: selectedSeats,
      imageUrl: selectedTrip.imageUrl || '',
      createdAt: firestore.FieldValue.serverTimestamp(),
    };
    try {
      await firestore().collection('booking').add(bookingData);
      Alert.alert('Đặt vé thành công!');
      setModalVisible(false);
      setSelectedSeats([]);
      setBookedSeats(prev => [...prev, ...selectedSeats]);
    } catch (error) {
      Alert.alert('Đặt vé thất bại:', error instanceof Error ? error.message : 'Lỗi không xác định');
    }
  };

  const renderItem = ({ item }: { item: Trip }) => (
    <TouchableOpacity
      style={styles.tripItem}
      onPress={() => {
        setSelectedTrip(item);
        setModalVisible(true);
        setSelectedSeats([]);
      }}
      activeOpacity={0.7}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        {item.imageUrl ? (
          <Image
            source={{ uri: item.imageUrl }}
            style={styles.tripImage}
          />
        ) : (
          <View style={[styles.tripImage, styles.noImage]}>
            <MaterialCommunityIcons name="bus" size={28} color="#bbb" />
          </View>
        )}
        <View style={{ flex: 1, paddingLeft: 12 }}>
          <Text style={styles.tripCompany}>{item.company}</Text>
          <Text style={styles.tripRoute}>{item.pickup} → {item.destination}</Text>
          <Text style={styles.tripTime}>🕒 {item.time}</Text>
        </View>
      </View>
      <MaterialCommunityIcons name="chevron-right" size={24} color="#999" />
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color="#3b82f6" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#3b82f6" barStyle="light-content" />
      <View style={styles.header}>
        <MaterialCommunityIcons name="" size={28} color="#fff" />
        <Text style={styles.headerTitle}>🚍 Đặt Vé Xe</Text>
      </View>

      <View style={styles.selectorContainer}>
        <Text style={styles.selectorLabel}>📍Tỉnh đi</Text>
        <FlatList
          horizontal
          data={provinces}
          keyExtractor={item => item}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.provinceItem, item === pickupProvince && styles.provinceSelected]}
              onPress={() => setPickupProvince(item)}
              activeOpacity={0.7}
            >
              <Text style={[styles.provinceText, item === pickupProvince && styles.provinceTextSelected]}>{item}</Text>
            </TouchableOpacity>
          )}
          showsHorizontalScrollIndicator={false}
        />
      </View>

      <View style={styles.selectorContainer}>
        <Text style={styles.selectorLabel}>📍Tỉnh đến</Text>
        <FlatList
          horizontal
          data={provinces}
          keyExtractor={item => item}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.provinceItem, item === destinationProvince && styles.provinceSelected]}
              onPress={() => setDestinationProvince(item)}
              activeOpacity={0.7}
            >
              <Text style={[styles.provinceText, item === destinationProvince && styles.provinceTextSelected]}>{item}</Text>
            </TouchableOpacity>
          )}
          showsHorizontalScrollIndicator={false}
        />
      </View>

      <View style={styles.datePickerContainer}>
        <Text style={styles.selectorLabel}>📝Chọn ngày đi</Text>
        <TouchableOpacity onPress={() => setShowDatePicker(true)} style={styles.dateDisplay}>
          <Text>{date.toLocaleDateString()}</Text>
          <MaterialCommunityIcons name="calendar" size={24} color="#333" />
        </TouchableOpacity>
        {showDatePicker && (
          <DateTimePicker
            value={date}
            mode="date"
            display="default"
            onChange={onChangeDate}
            minimumDate={new Date()}
          />
        )}
      </View>

      <TouchableOpacity
        style={styles.searchButton}
        onPress={handleSearch}
        activeOpacity={0.8}
      >
        <Text style={styles.searchButtonText}>🔍🚌Tìm chuyến</Text>
      </TouchableOpacity>

      <FlatList
        data={filteredTrips}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ListEmptyComponent={<Text style={styles.noResults}>Không có chuyến nào phù hợp.</Text>}
        style={{ marginTop: 8 }}
      />

      {/* Modal chọn ghế */}
      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Chọn ghế 🪑(tối đa 5 ghế)</Text>
            <Text style={{ marginBottom: 10 }}>
              {selectedTrip?.pickup} → {selectedTrip?.destination} | {selectedTrip?.time} | {date.toLocaleDateString()}
            </Text>

            <View style={styles.seatGrid}>
              {[...Array(30)].map((_, i) => {
                const seatNumber = i + 1;
                const isBooked = bookedSeats.includes(seatNumber);
                const isSelected = selectedSeats.includes(seatNumber);
                return (
                  <TouchableOpacity
                    key={seatNumber}
                    style={[
                      styles.seat,
                      isBooked ? styles.seatBooked :
                        isSelected ? styles.seatSelected :
                          styles.seatAvailable,
                    ]}
                    onPress={() => toggleSeat(seatNumber)}
                    disabled={isBooked}
                    activeOpacity={0.7}
                    accessibilityLabel={`Ghế số ${seatNumber}`}
                    accessibilityState={{ disabled: isBooked, selected: isSelected }}
                  >
                    <Text style={{ color: isBooked ? '#666' : isSelected ? '#fff' : '#333' }}>{seatNumber}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: '#ccc' }]}
                onPress={() => setModalVisible(false)}
                activeOpacity={0.7}
              >
                <Text>❌Huỷ</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, { backgroundColor: '#3b82f6' }]}
                onPress={handleConfirmBooking}
                activeOpacity={0.7}
              >
                <Text style={{ color: '#fff' }}>✅Xác nhận</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    backgroundColor: '#3b82f6',
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    marginLeft: 12,
  },
  selectorContainer: {
    paddingHorizontal: 12,
    marginTop: 12,
  },
  selectorLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
    color: '#333',
  },
  provinceItem: {
    backgroundColor: '#f2f2f2',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    marginRight: 8,
  },
  provinceSelected: {
    backgroundColor: '#A6D6D6',
  },
  provinceText: {
    fontSize: 14,
    color: '#1B56FD',
  },
  provinceTextSelected: {
    color: '#CB0404',
  },
  datePickerContainer: {
    paddingHorizontal: 12,
    marginTop: 12,
  },
  dateDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    borderColor: '#999',
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    justifyContent: 'space-between',
  },
  searchButton: {
    backgroundColor: '#F3C623',
    margin: 12,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  searchButtonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
  noResults: {
    textAlign: 'center',
    marginTop: 40,
    color: '#999',
    fontSize: 16,
  },
  tripItem: {
    backgroundColor: '#f9f9f9',
    marginHorizontal: 22,
    marginVertical: 10,
    borderRadius: 12,
    padding: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 1,
  },
  tripImage: {
    width: 90,
    height: 100,
    borderRadius: 8,
    backgroundColor: '#AFDDFF',
  },
  noImage: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  tripCompany: {
    fontWeight: '700',
    fontSize: 16,
    marginBottom: 4,
    color: '#333',
  },
  tripRoute: {
    fontSize: 14,
    color: '#555',
  },
  tripTime: {
    fontSize: 12,
    color: '#999',
  },

  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  modalContainer: {
    backgroundColor: '#F4E7E1',
    borderRadius: 12,
    padding: 20,
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
  },
  seatGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginVertical: 12,
  },
  seat: {
    width: 40,
    height: 40,
    margin: 4,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#999',
  },
  seatAvailable: {
    backgroundColor: '#CAE8BD',
  },
  seatSelected: {
    backgroundColor: '#D5451B',
    borderColor: '#D5451B',
  },
  seatBooked: {
    backgroundColor: '#F7AD45',
    borderColor: '#6b7280',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 6,
  },
});

export default ChuyenDiTab;
