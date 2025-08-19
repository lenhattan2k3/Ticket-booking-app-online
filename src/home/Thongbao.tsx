import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { ThongBaoStackParamList } from '../../navigation/ThongBaoStackNavigator';

const Thongbao: React.FC = () => {
  const navigation = useNavigation<NavigationProp<ThongBaoStackParamList>>();
  const [activeTab, setActiveTab] = useState<'Chuyến đi' | 'Khuyến mãi'>('Chuyến đi');

  const handleTabPress = (tab: 'Chuyến đi' | 'Khuyến mãi') => {
    setActiveTab(tab);
    if (tab === 'Chuyến đi') {
      navigation.navigate('ChuyenDi');
    } else {
      navigation.navigate('KhuyenMai');
    }
  };

  return (
    <View style={styles.container}>
      {/* Thanh trên cùng */}
      <View style={styles.headerContainer}>
        <Text style={styles.headerText}>🔔Thông báo</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          onPress={() => handleTabPress('Chuyến đi')}
          style={activeTab === 'Chuyến đi' ? styles.activeTab : styles.inactiveTab}
        >
          <Text style={[styles.tabText, { color: activeTab === 'Chuyến đi' ? '#2962FF' : '#555' }]}>Chuyến đi</Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => handleTabPress('Khuyến mãi')}
          style={activeTab === 'Khuyến mãi' ? styles.activeTab : styles.inactiveTab}
        >
          <Text style={[styles.tabText, { color: activeTab === 'Khuyến mãi' ? '#2962FF' : '#555' }]}>Khuyến mãi</Text>
        </TouchableOpacity>
      </View>

      {/* Notification Content */}
      <View style={styles.contentContainer}>
        <Image
          source={require('../image/travel.png')}
          style={styles.image}
          resizeMode="contain"
        />
        <Text style={styles.title}>Bạn chưa có thông báo nào</Text>
        <Text style={styles.description}>
          Bạn sẽ nhận được thông báo khi có cập nhật về chuyến đi, điểm thưởng hoặc khuyến mãi.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F7FB', // giống background Vé của tôi
  },
  headerContainer: {
    backgroundColor: '#3b82f6', // giống header Vé của tôi
    paddingVertical: 16,
    paddingHorizontal: 24,
    alignItems: 'flex-start',
  },
  headerText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
  },
  tabContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingVertical: 7,
    backgroundColor: '#FFFFFF',
    elevation: 3,
    borderRadius: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  activeTab: {
    borderBottomWidth: 3,
    borderBottomColor: '#2962FF', // đổi thành xanh Vé của tôi
    paddingVertical: 6,
    paddingHorizontal: 30,
    marginHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  inactiveTab: {
    paddingVertical: 6,
    paddingHorizontal: 30,
    marginHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  tabText: {
    fontSize: 18, // tăng font size tab
    fontWeight: '400', // fontWeight đồng bộ
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  image: {
    width: 140, // to hơn
    height: 140 , // to hơn
    marginBottom: 24,
  },
  title: {
    fontWeight: '700',
    fontSize: 20 ,
    color: '#111',
    marginBottom: 10 ,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    maxWidth: 320,
    lineHeight: 22,
  },
});

export default Thongbao;
