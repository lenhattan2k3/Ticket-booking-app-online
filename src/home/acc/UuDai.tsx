import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const UuDai = () => {
  const uuDaiList = [
    {
      id: 1,
      title: 'Giảm 20% cho đơn vé đầu tiên',
      desc: 'Áp dụng cho khách hàng mới đăng ký.',
      icon: 'local-offer',
    },
    {
      id: 2,
      title: 'Tặng 50 điểm thưởng',
      desc: 'Khi giới thiệu bạn bè sử dụng app.',
      icon: 'card-giftcard',
    },
    {
      id: 3,
      title: 'Ưu đãi sinh nhật',
      desc: 'Giảm 30% cho chuyến đi vào ngày sinh nhật bạn.',
      icon: 'cake',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>🎁 Ưu Đãi Dành Riêng Cho Bạn</Text>

      {uuDaiList.map((item) => (
        <View key={item.id} style={styles.card}>
          <Icon name={item.icon} size={30} color="#FF6F00" style={styles.icon} />
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.desc}>{item.desc}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

export default UuDai;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f6f6',
    padding: 16,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
    color: '#333',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 3,
  },
  icon: {
    marginRight: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  desc: {
    fontSize: 14,
    color: '#777',
    marginTop: 4,
  },
});
