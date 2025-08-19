// src/home/acc/KhuyenMai.tsx
import React from 'react';
import { View, Text, FlatList, StyleSheet, Image } from 'react-native';

const promotions = [
  {
    id: '1',
    title: 'Giảm 50% cho chuyến đi đầu tiên!',
    description: 'Áp dụng cho khách hàng mới. Sử dụng mã: NEW50',
    image: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png',
  },
  {
    id: '2',
    title: 'Tặng 20.000đ khi giới thiệu bạn bè',
    description: 'Nhận tiền thưởng khi bạn bè hoàn thành chuyến đi đầu tiên.',
    image: 'https://cdn-icons-png.flaticon.com/512/4221/4221419.png',
  },
  {
    id: '3',
    title: 'Ưu đãi cuối tuần',
    description: 'Giảm giá đến 30% khi đặt xe vào thứ 7, chủ nhật.',
    image: 'https://cdn-icons-png.flaticon.com/512/3523/3523063.png',
  },
  {
    id: '4',
    title: 'Hoàn tiền 10% mỗi chuyến đi',
    description: 'Nhận hoàn tiền vào ví khi sử dụng trong tháng này.',
    image: 'https://cdn-icons-png.flaticon.com/512/2910/2910791.png',
  },
  {
    id: '5',
    title: 'Ưu đãi học sinh - sinh viên',
    description: 'Nhập mã STUDENT giảm ngay 20%.',
    image: 'https://cdn-icons-png.flaticon.com/512/3135/3135789.png',
  },
  {
    id: '6',
    title: 'Miễn phí 1 chuyến mỗi tuần',
    description: 'Khi sử dụng app liên tục trong 5 ngày.',
    image: 'https://cdn-icons-png.flaticon.com/512/3771/3771559.png',
  },
  {
    id: '7',
    title: 'Đặt xe nhóm - nhận ưu đãi lớn',
    description: 'Càng đông càng giảm, lên đến 40%.',
    image: 'https://cdn-icons-png.flaticon.com/512/3524/3524659.png',
  },
  {
    id: '8',
    title: 'Đi làm mỗi ngày - tích điểm đổi quà',
    description: 'Mỗi chuyến đi đều có thưởng.',
    image: 'https://cdn-icons-png.flaticon.com/512/566/566294.png',
  },
  {
    id: '9',
    title: 'Thứ 2 vui vẻ',
    description: 'Giảm 25% cho các chuyến trong ngày thứ 2.',
    image: 'https://cdn-icons-png.flaticon.com/512/888/888879.png',
  },
  {
    id: '10',
    title: 'Ưu đãi khách hàng thân thiết',
    description: 'Tăng bậc thành viên để nhận mã giảm thêm.',
    image: 'https://cdn-icons-png.flaticon.com/512/3239/3239959.png',
  },
  {
    id: '11',
    title: 'Tặng mã “SIEURINH”',
    description: 'Giảm 40% cho 3 chuyến đầu trong tuần.',
    image: 'https://cdn-icons-png.flaticon.com/512/1029/1029183.png',
  },
  {
    id: '12',
    title: 'Ưu đãi 12.12',
    description: 'Ngày hội siêu giảm giá toàn quốc.',
    image: 'https://cdn-icons-png.flaticon.com/512/2620/2620961.png',
  },
  {
    id: '13',
    title: 'Tết sum vầy, quà trao tay',
    description: 'Nhập mã “XUAN2025” để nhận quà đầu năm.',
    image: 'https://cdn-icons-png.flaticon.com/512/4697/4697333.png',
  },
  {
    id: '14',
    title: 'Quay số trúng thưởng',
    description: 'Tham gia mỗi khi hoàn thành chuyến đi.',
    image: 'https://cdn-icons-png.flaticon.com/512/1040/1040230.png',
  },
  {
    id: '15',
    title: 'Miễn phí huỷ chuyến',
    description: 'Trong 3 lần đầu tiên mỗi tháng.',
    image: 'https://cdn-icons-png.flaticon.com/512/992/992703.png',
  },
  {
    id: '16',
    title: 'Ưu đãi khi đặt giờ cao điểm',
    description: 'Nhập mã RUSH giảm 10%.',
    image: 'https://cdn-icons-png.flaticon.com/512/2303/2303993.png',
  },
  {
    id: '17',
    title: 'Khuyến mãi giờ vàng',
    description: 'Từ 12h-13h mỗi ngày, giảm 25%.',
    image: 'https://cdn-icons-png.flaticon.com/512/3238/3238995.png',
  },
  {
    id: '18',
    title: 'Giảm 15% cho khách nữ',
    description: 'Áp dụng vào thứ 3 hàng tuần.',
    image: 'https://cdn-icons-png.flaticon.com/512/2922/2922561.png',
  },
  {
    id: '19',
    title: 'Voucher hoàn tiền 30K',
    description: 'Khi thanh toán bằng ví điện tử.',
    image: 'https://cdn-icons-png.flaticon.com/512/633/633611.png',
  },
  {
    id: '20',
    title: 'Tri ân tài xế - khuyến mãi đồng hành',
    description: 'Giảm giá cho khách hàng thân thiết với tài xế yêu thích.',
    image: 'https://cdn-icons-png.flaticon.com/512/4712/4712057.png',
  },
];


const KhuyenMai = () => {
  const renderItem = ({ item }: { item: typeof promotions[0] }) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />
      <View style={styles.textContainer}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.desc}>{item.description}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Khuyến mãi hấp dẫn</Text>
      <FlatList
        data={promotions}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

export default KhuyenMai;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F7FB',
    paddingTop: 20,
  },
  header: {
    fontSize: 22,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 10,
    color: '#333',
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  card: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  image: {
    width: 50,
    height: 50,
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
    color: '#111',
  },
  desc: {
    fontSize: 14,
    color: '#666',
  },
});
