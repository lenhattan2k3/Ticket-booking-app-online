import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import auth from '@react-native-firebase/auth';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AccountStackParamList } from '../../navigation/AccountFeatureStack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

type NavigationProp = NativeStackNavigationProp<AccountStackParamList>;

const Taikhoan = () => {
  const navigation = useNavigation<NavigationProp>();

  const handleSignOut = async () => {
    try {
      await auth().signOut();
    } catch (error) {
      Alert.alert('Lỗi', 'Đăng xuất thất bại');
    }
  };

  const features = [
    { icon: 'star-outline', label: 'Điểm thưởng của tôi', screen: 'DiemThuong' },
    { icon: 'tag-outline', label: 'Ưu đãi', screen: 'UuDai' },
    { icon: 'gift-outline', label: 'Giới thiệu nhận quà', screen: 'GioiThieu' },
    { icon: 'credit-card-outline', label: 'Quản lý thẻ', screen: 'QuanLyThe' },
    { icon: 'message-text-outline', label: 'Đánh giá chuyến đi', screen: 'DanhGiaChuyenDi' },
    { icon: 'cog-outline', label: 'Cài đặt', screen: 'CaiDat' },
    { icon: 'lifebuoy', label: 'Trung tâm Hỗ trợ', screen: 'HoTro' },
    { icon: 'pencil-outline', label: 'Góp ý', screen: 'GopY' },
    { icon: 'translate', label: 'Ngôn ngữ', screen: 'NgonNgu' },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>NT</Text>
        </View>
        <View style={styles.userInfo}>
          <Text style={styles.name}>Nhật Tân </Text>
          <Text style={styles.sub}>làm ra </Text>
          <TouchableOpacity
            style={styles.editTextContainer}
            onPress={() => navigation.navigate('EditProfile')} // Điều hướng đến màn hình chỉnh sửa
          >
            <Text style={styles.editText}>Chỉnh sửa</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.card}>
        {features.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.menuItem}
            onPress={() => navigation.navigate(item.screen as keyof AccountStackParamList)}
          >
            <View style={styles.iconContainer}>
              <Icon name={item.icon} size={22} color="#007AFF" />
            </View>
            <Text style={styles.menuText}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleSignOut}>
        <Text style={styles.logoutText}>Đăng xuất</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: 30,
    paddingHorizontal: 20,
    backgroundColor: '#F4F4F4',
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  avatar: {
    backgroundColor: '#6DD0FF',
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  avatarText: { color: '#fff', fontWeight: 'bold', fontSize: 18 },
  userInfo: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  name: { fontSize: 16, fontWeight: '600' },
  sub: { fontSize: 13, color: '#888' },
  editTextContainer: {
    marginTop: 5,
  },
  editText: {
    fontSize: 12,
    color: '#007AFF',
    fontWeight: '500',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 4,
    marginBottom: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderBottomColor: '#EAEAEA',
    borderBottomWidth: 1,
  },
  iconContainer: {
    width: 28,
    alignItems: 'center',
    marginRight: 12,
  },
  menuText: { fontSize: 15, color: '#333' },

  logoutButton: {
    backgroundColor: '#FF3B30',
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
    marginBottom: 30,
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default Taikhoan;
