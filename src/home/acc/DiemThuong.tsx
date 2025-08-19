import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome5';

const DiemThuong = () => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <LinearGradient colors={['#4c669f', '#3b5998', '#192f6a']} style={styles.header}>
        <Text style={styles.title}>Điểm Thưởng</Text>
        <Icon name="coins" size={50} color="#fff" />
        <Text style={styles.pointText}>1,250 điểm</Text>
        <Text style={styles.subText}>Bạn là khách hàng thân thiết!</Text>
      </LinearGradient>

      <View style={styles.body}>
        <Text style={styles.sectionTitle}>Lịch sử điểm</Text>

        <View style={styles.card}>
          <Text style={styles.cardText}>Đặt vé tuyến Sài Gòn - Hà Nội</Text>
          <Text style={styles.cardPoint}>+200 điểm</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardText}>Tham gia chương trình ưu đãi</Text>
          <Text style={styles.cardPoint}>+150 điểm</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardText}>Đặt vé tuyến Đà Nẵng - Huế</Text>
          <Text style={styles.cardPoint}>+100 điểm</Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default DiemThuong;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f2f2f2',
    paddingBottom: 30,
  },
  header: {
    paddingVertical: 40,
    alignItems: 'center',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  pointText: {
    fontSize: 34,
    color: '#fff',
    fontWeight: 'bold',
    marginTop: 10,
  },
  subText: {
    color: '#eee',
    marginTop: 5,
  },
  body: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 3,
  },
  cardText: {
    fontSize: 16,
    fontWeight: '500',
  },
  cardPoint: {
    color: '#3b5998',
    fontWeight: 'bold',
    marginTop: 5,
  },
});
