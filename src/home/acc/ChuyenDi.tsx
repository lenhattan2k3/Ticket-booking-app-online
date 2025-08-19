// src/home/acc/ChuyenDi.tsx
import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  Dimensions,
  Animated,
} from 'react-native';

const screenWidth = Dimensions.get('window').width;

const trips = [
  {
    id: '1',
    title: 'Đi học mỗi ngày',
    description: 'Di chuyển đến trường học một cách thuận tiện.',
    image: 'https://cdn-icons-png.flaticon.com/512/2942/2942456.png',
  },
  {
    id: '2',
    title: 'Đi làm sáng sớm',
    description: 'Bắt đầu một ngày làm việc hiệu quả.',
    image: 'https://cdn-icons-png.flaticon.com/512/3771/3771555.png',
  },
  {
    id: '3',
    title: 'Dạo phố cuối tuần',
    description: 'Thư giãn, đi dạo, mua sắm nhẹ nhàng.',
    image: 'https://cdn-icons-png.flaticon.com/512/2991/2991148.png',
  },
  {
    id: '4',
    title: 'Du lịch ngoại ô',
    description: 'Khám phá thiên nhiên, tránh xa đô thị.',
    image: 'https://cdn-icons-png.flaticon.com/512/7436/7436814.png',
  },
  {
    id: '5',
    title: 'Đi chợ mua đồ',
    description: 'Tiện lợi cho việc đi chợ mỗi ngày.',
    image: 'https://cdn-icons-png.flaticon.com/512/3081/3081559.png',
  },
  {
    id: '6',
    title: 'Đưa đón người thân',
    description: 'Đưa đón người thân một cách an toàn.',
    image: 'https://cdn-icons-png.flaticon.com/512/2702/2702132.png',
  },
  {
    id: '7',
    title: 'Đưa trẻ đi học',
    description: 'Đảm bảo bé đến trường đúng giờ.',
    image: 'https://cdn-icons-png.flaticon.com/512/3011/3011270.png',
  },
  {
    id: '8',
    title: 'Chuyến đi đêm',
    description: 'Di chuyển về khuya an toàn và tiện lợi.',
    image: 'https://cdn-icons-png.flaticon.com/512/3063/3063826.png',
  },
  {
    id: '9',
    title: 'Đi chơi cuối tuần',
    description: 'Giải trí, tụ tập bạn bè vui vẻ.',
    image: 'https://cdn-icons-png.flaticon.com/512/2343/2343966.png',
  },
  {
    id: '10',
    title: 'Đi tập gym',
    description: 'Chuyến đi đến phòng tập thể dục.',
    image: 'https://cdn-icons-png.flaticon.com/512/2331/2331970.png',
  },
  {
    id: '11',
    title: 'Tham quan bảo tàng',
    description: 'Một ngày khám phá lịch sử và nghệ thuật.',
    image: 'https://cdn-icons-png.flaticon.com/512/4149/4149645.png',
  },
  {
    id: '12',
    title: 'Đi sân bay',
    description: 'Đưa đón tại sân bay đúng giờ.',
    image: 'https://cdn-icons-png.flaticon.com/512/2242/2242465.png',
  },
  {
    id: '13',
    title: 'Đi nhà thờ',
    description: 'Chuyến đi cuối tuần đến nơi tâm linh.',
    image: 'https://cdn-icons-png.flaticon.com/512/2951/2951129.png',
  },
  {
    id: '14',
    title: 'Đón bạn từ ga',
    description: 'Chuyến đi đón người thân từ nhà ga.',
    image: 'https://cdn-icons-png.flaticon.com/512/865/865021.png',
  },
  {
    id: '15',
    title: 'Chuyến đi picnic',
    description: 'Cuối tuần dã ngoại với gia đình.',
    image: 'https://cdn-icons-png.flaticon.com/512/857/857681.png',
  },
  {
    id: '16',
    title: 'Đi hội chợ',
    description: 'Khám phá và thưởng thức ẩm thực.',
    image: 'https://cdn-icons-png.flaticon.com/512/2090/2090653.png',
  },
  {
    id: '17',
    title: 'Tham dự sự kiện',
    description: 'Di chuyển đến hội nghị, buổi tiệc.',
    image: 'https://cdn-icons-png.flaticon.com/512/1484/1484552.png',
  },
  {
    id: '18',
    title: 'Đi khám bệnh',
    description: 'Đưa đón đến bệnh viện đúng giờ.',
    image: 'https://cdn-icons-png.flaticon.com/512/3621/3621435.png',
  },
  {
    id: '19',
    title: 'Giao hàng',
    description: 'Vận chuyển hàng hóa an toàn.',
    image: 'https://cdn-icons-png.flaticon.com/512/1146/1146869.png',
  },
  {
    id: '20',
    title: 'Chuyến đi ngẫu hứng',
    description: 'Tự do khám phá bất ngờ!',
    image: 'https://cdn-icons-png.flaticon.com/512/190/190411.png',
  },
];

const ChuyenDi = () => {
  const scrollY = new Animated.Value(0);

  const renderItem = ({ item, index }: { item: typeof trips[0]; index: number }) => {
    const scale = scrollY.interpolate({
      inputRange: [-1, 0, 150 * index, 150 * (index + 2)],
      outputRange: [1, 1, 1, 0],
    });

    return (
      <Animated.View style={[styles.card, { transform: [{ scale }] }]}>
        <Image source={{ uri: item.image }} style={styles.image} />
        <View style={styles.textContainer}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.desc}>{item.description}</Text>
        </View>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🛺 Các chuyến đi nổi bật</Text>
      <Animated.FlatList
        data={trips}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default ChuyenDi;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F4F8',
    paddingTop: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    color: '#2C3E50',
  },
  list: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },
  card: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  image: {
    width: 56,
    height: 56,
    marginRight: 16,
    borderRadius: 12,
    backgroundColor: '#f0f0f0',
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1C1E',
    marginBottom: 4,
  },
  desc: {
    fontSize: 13,
    color: '#6B7280',
  },
});
