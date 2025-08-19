import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
  Alert,
  Platform,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { launchImageLibrary } from 'react-native-image-picker';
import firestore from '@react-native-firebase/firestore';
import storage from '@react-native-firebase/storage';
import DateTimePicker from '@react-native-community/datetimepicker';
import RNPickerSelect from 'react-native-picker-select';

type Trip = {
  id: string;
  company: string;
  time: string;
  pickup: string;
  destination: string;
  imageUrl: string;
};

const provinces = [
  { label: 'An Giang', value: 'An Giang' },
  { label: 'Bà Rịa - Vũng Tàu', value: 'Bà Rịa - Vũng Tàu' },
  { label: 'Bắc Giang', value: 'Bắc Giang' },
  { label: 'Bắc Kạn', value: 'Bắc Kạn' },
  { label: 'Bạc Liêu', value: 'Bạc Liêu' },
  { label: 'Bắc Ninh', value: 'Bắc Ninh' },
  { label: 'Bến Tre', value: 'Bến Tre' },
  { label: 'Bình Định', value: 'Bình Định' },
  { label: 'Bình Dương', value: 'Bình Dương' },
  { label: 'Bình Phước', value: 'Bình Phước' },
  { label: 'Bình Thuận', value: 'Bình Thuận' },
  { label: 'Cà Mau', value: 'Cà Mau' },
  { label: 'Cần Thơ', value: 'Cần Thơ' },
  { label: 'Cao Bằng', value: 'Cao Bằng' },
  { label: 'Đà Nẵng', value: 'Đà Nẵng' },
  { label: 'Đắk Lắk', value: 'Đắk Lắk' },
  { label: 'Đắk Nông', value: 'Đắk Nông' },
  { label: 'Điện Biên', value: 'Điện Biên' },
  { label: 'Đồng Nai', value: 'Đồng Nai' },
  { label: 'Đồng Tháp', value: 'Đồng Tháp' },
  { label: 'Gia Lai', value: 'Gia Lai' },
  { label: 'Hà Giang', value: 'Hà Giang' },
  { label: 'Hà Nam', value: 'Hà Nam' },
  { label: 'Hà Nội', value: 'Hà Nội' },
  { label: 'Hà Tĩnh', value: 'Hà Tĩnh' },
  { label: 'Hải Dương', value: 'Hải Dương' },
  { label: 'Hải Phòng', value: 'Hải Phòng' },
  { label: 'Hậu Giang', value: 'Hậu Giang' },
  { label: 'Hòa Bình', value: 'Hòa Bình' },
  { label: 'Hưng Yên', value: 'Hưng Yên' },
  { label: 'Khánh Hòa', value: 'Khánh Hòa' },
  { label: 'Kiên Giang', value: 'Kiên Giang' },
  { label: 'Kon Tum', value: 'Kon Tum' },
  { label: 'Lai Châu', value: 'Lai Châu' },
  { label: 'Lâm Đồng', value: 'Lâm Đồng' },
  { label: 'Lạng Sơn', value: 'Lạng Sơn' },
  { label: 'Lào Cai', value: 'Lào Cai' },
  { label: 'Long An', value: 'Long An' },
  { label: 'Nam Định', value: 'Nam Định' },
  { label: 'Nghệ An', value: 'Nghệ An' },
  { label: 'Ninh Bình', value: 'Ninh Bình' },
  { label: 'Ninh Thuận', value: 'Ninh Thuận' },
  { label: 'Phú Thọ', value: 'Phú Thọ' },
  { label: 'Phú Yên', value: 'Phú Yên' },
  { label: 'Quảng Bình', value: 'Quảng Bình' },
  { label: 'Quảng Nam', value: 'Quảng Nam' },
  { label: 'Quảng Ngãi', value: 'Quảng Ngãi' },
  { label: 'Quảng Ninh', value: 'Quảng Ninh' },
  { label: 'Quảng Trị', value: 'Quảng Trị' },
  { label: 'Sóc Trăng', value: 'Sóc Trăng' },
  { label: 'Sơn La', value: 'Sơn La' },
  { label: 'Tây Ninh', value: 'Tây Ninh' },
  { label: 'Thái Bình', value: 'Thái Bình' },
  { label: 'Thái Nguyên', value: 'Thái Nguyên' },
  { label: 'Thanh Hóa', value: 'Thanh Hóa' },
  { label: 'Thừa Thiên Huế', value: 'Thừa Thiên Huế' },
  { label: 'Tiền Giang', value: 'Tiền Giang' },
  { label: 'TP. Hồ Chí Minh', value: 'TP. Hồ Chí Minh' },
  { label: 'Trà Vinh', value: 'Trà Vinh' },
  { label: 'Tuyên Quang', value: 'Tuyên Quang' },
  { label: 'Vĩnh Long', value: 'Vĩnh Long' },
  { label: 'Vĩnh Phúc', value: 'Vĩnh Phúc' },
  { label: 'Yên Bái', value: 'Yên Bái' },
];


const formatTime = (date: Date) => {
  const h = date.getHours();
  const m = date.getMinutes();
  return `${h < 10 ? '0' : ''}${h}:${m < 10 ? '0' : ''}${m}`;
};

const ThemChuyen = () => {
  const [company, setCompany] = useState('');
  const [time, setTime] = useState('');
  const [pickup, setPickup] = useState('');
  const [destination, setDestination] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [tripList, setTripList] = useState<Trip[]>([]);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());

  const onChangeTime = (event: any, selected?: Date) => {
    setShowTimePicker(false);
    if (selected) {
      setSelectedDate(selected);
      setTime(formatTime(selected));
    }
  };

  const pickImage = async () => {
    const result = await launchImageLibrary({ mediaType: 'photo', quality: 0.7 });
    if (result.assets && result.assets.length > 0) {
      setImageUri(result.assets[0].uri || null);
    }
  };

  const uploadImage = async (uri: string): Promise<string> => {
    if (!uri) return '';
    const filename = uri.substring(uri.lastIndexOf('/') + 1);
    const uploadUri = Platform.OS === 'ios' ? uri.replace('file://', '') : uri;
    const reference = storage().ref(`trips/${filename}`);
    await reference.putFile(uploadUri);
    return await reference.getDownloadURL();
  };

  const handleSave = async () => {
    if (!company || !time || !pickup || !destination) {
      Alert.alert('⚠️ Thiếu thông tin', 'Vui lòng nhập đầy đủ các trường.');
      return;
    }

    setUploading(true);
    try {
      let imageUrl = '';
      if (imageUri) imageUrl = await uploadImage(imageUri);

      await firestore().collection('trips').add({
        company,
        time,
        pickup,
        destination,
        imageUrl,
        createdAt: firestore.FieldValue.serverTimestamp(),
      });

      Alert.alert('✅ Thành công', 'Đã thêm chuyến xe.');
      setCompany('');
      setTime('');
      setPickup('');
      setDestination('');
      setImageUri(null);
    } catch (error: any) {
      Alert.alert('❌ Lỗi', 'Không thể lưu: ' + error.message);
    } finally {
      setUploading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = firestore()
      .collection('trips')
      .orderBy('createdAt', 'desc')
      .onSnapshot(snapshot => {
        const data: Trip[] = snapshot.docs.map(doc => ({
          id: doc.id,
          ...(doc.data() as Omit<Trip, 'id'>),
        }));
        setTripList(data);
      });

    return () => unsubscribe();
  }, []);

  const renderTripItem = ({ item }: { item: Trip }) => (
    <View style={styles.tripCard}>
      {item.imageUrl ? (
        <Image source={{ uri: item.imageUrl }} style={styles.tripImage} />
      ) : (
        <View style={[styles.tripImage, {backgroundColor: '#D1D9E6', justifyContent: 'center', alignItems: 'center'}]}>
          <Text style={{color: '#5A6D8A'}}>No Image</Text>
        </View>
      )}
      <View style={{ flex: 1, marginLeft: 10 }}>
        <Text style={styles.tripText}>🚌 {item.company}</Text>
        <Text style={styles.tripText}>🕒 {item.time}</Text>
        <Text style={styles.tripText}>📍 {item.pickup} ➜ {item.destination}</Text>
      </View>
    </View>
  );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>✈️ Thêm chuyến xe mới</Text>

      <Text style={styles.label}>🚌 Tên hãng xe</Text>
      <TextInput
        placeholder="Nhập tên hãng xe"
        placeholderTextColor="#9CA3AF"
        value={company}
        onChangeText={setCompany}
        style={styles.input}
      />

      <Text style={styles.label}>⏰ Giờ đi</Text>
      <TouchableOpacity onPress={() => setShowTimePicker(true)} style={styles.timePicker}>
        <Text style={styles.timePickerText}>
          {time ? `Giờ đi: ${time}` : 'Chọn giờ đi'}
        </Text>
      </TouchableOpacity>

      {showTimePicker && (
        <DateTimePicker
          value={selectedDate}
          mode="time"
          is24Hour
          display="spinner"
          onChange={onChangeTime}
        />
      )}

      <View style={styles.routeContainer}>
        <View style={{ flex: 1, marginRight: 8 }}>
          <Text style={styles.label}>🚩 Điểm đón</Text>
          <RNPickerSelect
            placeholder={{ label: 'Chọn điểm đón', value: '' }}
            items={provinces}
            onValueChange={setPickup}
            value={pickup}
            useNativeAndroidPickerStyle={false}
            style={pickerSelectStyles}
          />
        </View>
        <View style={{ flex: 1, marginLeft: 8 }}>
          <Text style={styles.label}>🚩 Điểm đến</Text>
          <RNPickerSelect
            placeholder={{ label: 'Chọn điểm đến', value: '' }}
            items={provinces}
            onValueChange={setDestination}
            value={destination}
            useNativeAndroidPickerStyle={false}
            style={pickerSelectStyles}
          />
        </View>
      </View>

      <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
        <Text style={styles.imagePickerText}>📷
          {imageUri ? 'Đổi ảnh' : 'Chọn ảnh'}
        </Text>
      </TouchableOpacity>

      {imageUri && (
        <Image
          source={{ uri: imageUri }}
          style={styles.previewImage}
          resizeMode="cover"
        />
      )}

      <TouchableOpacity
        style={[styles.saveButton, uploading && { backgroundColor: '#9CA3AF' }]}
        onPress={handleSave}
        disabled={uploading}
      >
        {uploading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.saveText}>💾 Lưu chuyến</Text>
        )}
      </TouchableOpacity>

      <Text style={styles.listHeading}>Danh sách chuyến đã thêm</Text>

      <FlatList
        data={tripList}
        keyExtractor={item => item.id}
        renderItem={renderTripItem}
        scrollEnabled={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#F7F9FA',
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 20,
    color: '#2E3A59',
  },
  label: {
    color: '#2E3A59',
    fontWeight: '600',
    marginBottom: 6,
    fontSize: 14,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D9E6',
    borderRadius: 10,
    padding: 14,
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
    color: '#34495E',
  },
  timePicker: {
    padding: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D1D9E6',
    marginBottom: 16,
  },
  timePickerText: {
    fontSize: 16,
    color: '#34495E',
  },
  routeContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  imagePicker: {
    marginVertical: 12,
    alignItems: 'center',
  },
  imagePickerText: {
    color: '#5A6D8A',
    fontWeight: '700',
    fontSize: 16,
  },
  previewImage: {
    width: '100%',
    height: 180,
    borderRadius: 10,
    marginBottom: 24,
  },
  saveButton: {
    backgroundColor: '#5A6D8A',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 30,
  },
  saveText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  listHeading: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    color: '#2E3A59',
  },
  tripCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    shadowColor: '#34495E',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 3,
  },
  tripImage: {
    width: 90,
    height: 90,
    borderRadius: 10,
    backgroundColor: '#D1D9E6',
  },
  tripText: {
    fontSize: 14,
    color: '#2E3A59',
    fontWeight: '600',
    marginBottom: 4,
  },
});

const pickerSelectStyles = StyleSheet.create({
  inputIOS: {
    fontSize: 14,
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#D1D9E6',
    borderRadius: 10,
    color: '#34495E',
    paddingRight: 30, // to ensure the text is never behind the icon
    backgroundColor: '#FFFFFF',
  },
  inputAndroid: {
    fontSize: 14,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#D1D9E6',
    borderRadius: 10,
    color: '#34495E',
    paddingRight: 30, // to ensure the text is never behind the icon
    backgroundColor: '#FFFFFF',
  },
});

export default ThemChuyen;
import { Picker } from '@react-native-picker/picker';