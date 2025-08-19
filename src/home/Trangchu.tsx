import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  SafeAreaView,
  ScrollView,
  TextInput,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Animated,
} from 'react-native';
import Swiper from 'react-native-swiper';
import firestore, { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { StackParamList, BaivietType } from '../../navigation/TrangChuStackNavigator';

const { width, height } = Dimensions.get('window');

type TrangchuNavProp = NativeStackNavigationProp<StackParamList, 'Trangchu'>;

const Trangchu: React.FC = () => {
  const navigation = useNavigation<TrangchuNavProp>();
  const [searchText, setSearchText] = useState('');
  const [baivietList, setBaivietList] = useState<BaivietType[]>([]);
  const [loading, setLoading] = useState(true);

  // Animation scale cho logo
  const [scaleAnim] = useState(new Animated.Value(1));

  const onPressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.9,
      useNativeDriver: true,
    }).start();
  };

  const onPressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  useEffect(() => {
    const unsubscribe = firestore()
      .collection('baiviet')
      .orderBy('createdAt', 'desc')
      .onSnapshot(
        (querySnapshot) => {
          const list: BaivietType[] = [];
          querySnapshot.forEach((doc) => {
            const data = doc.data() as Omit<BaivietType, 'id'>;
            list.push({ id: doc.id, ...data });
          });
          setBaivietList(list);
          setLoading(false);
        },
        (error) => {
          console.error('Lỗi lấy dữ liệu từ Firestore:', error);
          setLoading(false);
        }
      );

    return () => unsubscribe();
  }, []);

  const filteredBaiviet = baivietList.filter(
    (item) =>
      (item.title?.toLowerCase() ?? '').includes(searchText.toLowerCase()) ||
      (item.detail?.toLowerCase() ?? '').includes(searchText.toLowerCase())
  );

  const formatDate = (timestamp: FirebaseFirestoreTypes.Timestamp) => {
    return timestamp?.toDate()?.toLocaleString() ?? '';
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" color="#0A84FF" style={{ marginTop: 20 }} />
      </SafeAreaView>
    );
  }

  // Header của danh sách: gồm carousel, logo, search + tiêu đề danh sách bài viết
  const ListHeader = () => (
    <View style={styles.topContainer}>
      {/* Carousel */}
      <View style={styles.carouselContainer}>
        <Swiper autoplay autoplayTimeout={3} showsPagination dotStyle={styles.dot} activeDotStyle={styles.activeDot}>
          <Image source={require('../../assets/images/img_car.jpg')} style={styles.image} />
          <Image source={require('../../assets/images/img_card.jpg')} style={styles.image} />
          <Image source={require('../../assets/images/OIP.jpg')} style={styles.image} />
        </Swiper>
      </View>

      {/* Thanh logo hãng xe (scroll ngang) */}
      <Text style={styles.sectionTitle}>🆘 Thương Hiệu
         🏎️ 🚕 🚗 🚙 🚕 🏁 🏎️ </Text>
      <View style={styles.logoScrollContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {[
            require('../../assets/images/logo1.png'),
            require('../../assets/images/logo2.png'),
            require('../../assets/images/logo3.jpg'),
            require('../../assets/images/logo4.png'),
            require('../../assets/images/logo5.png'),
            require('../../assets/images/logo6.jpg'),
            require('../../assets/images/logo4.png'),
            require('../../assets/images/logo3.jpg'),
            require('../../assets/images/logo2.png'),
            require('../../assets/images/logo1.png'),
          ].map((logo, index) => (
            <TouchableOpacity
              key={index}
              activeOpacity={0.8}
              onPressIn={onPressIn}
              onPressOut={onPressOut}
            >
              <Animated.View style={[styles.logoWrapper, { transform: [{ scale: scaleAnim }] }]}>
                <Image source={logo} style={styles.logoImage} />
              </Animated.View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="🔍 Tìm kiếm bài viết..."
          placeholderTextColor="#888"
          style={styles.searchInput}
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      {/* Section Title */}
      <Text style={styles.sectionTitle}>📌 Danh sách bài viết 🔥</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={filteredBaiviet}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={<Text style={styles.emptyText}>Không tìm thấy kết quả phù hợp.</Text>}
        ListHeaderComponent={ListHeader}
        stickyHeaderIndices={[0]} // nếu muốn phần header cố định khi scroll (tùy chọn)
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.articleCard}
            onPress={() => navigation.navigate('Chitiet', { baiviet: item })}
          >
            <Image source={{ uri: item.imageUrl ?? '' }} style={styles.articleImage} />
            <View style={styles.articleContent}>
              <Text style={styles.articleTitle}>{item.title ?? 'Không có tiêu đề'}</Text>
              <Text style={styles.articleDesc} numberOfLines={3}>
                {item.detail ?? 'Không có nội dung'}
              </Text>
              <Text style={styles.articleDate}>{item.createdAt ? formatDate(item.createdAt) : 'Không rõ ngày'}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
};

export default Trangchu;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  topContainer: {
    paddingBottom: 10,
    minHeight: 400,
    backgroundColor: '#F3F4F6',
  },
  carouselContainer: {
    height: 200,
    marginHorizontal: 16,
    marginTop: 14,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#1E40AF',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  image: {
    width: '100%',
    height: 200,
    resizeMode: 'cover',
  },
  dot: {
    backgroundColor: 'rgba(183, 32, 69, 0.3)',
    width: 9,
    height: 9,
    borderRadius: 4.5,
    margin: 4,
  },
  activeDot: {
    backgroundColor: '#2563EB',
    width: 12,
    height: 12,
    borderRadius: 6,
    margin: 4,
  },
  logoScrollContainer: {
    marginTop: 20,
    paddingLeft: 16,
    paddingBottom: 1,
    height: 100,
     backgroundColor: '#FFFDF6',
  },
  logoWrapper: {
    marginRight: 16,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    width: 90,
    height: 90,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#547792', // viền tím xanh sang trọng

    shadowColor: '#4F46E5',
    shadowOpacity: 0.4,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },

    elevation: 15,
  },
  logoImage: {
    width: 75,
    height: 75,
    resizeMode: 'contain',
  },
  searchContainer: {
    marginTop: 10,
    marginHorizontal: 16,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 14,
    fontSize: 17,
    color: '#1E293B',
    borderWidth: 1.8,
    borderColor: '#2563EB',
    shadowColor: '#2563EB',
    shadowOpacity: 0.15,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FF0B55',
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 8,
  },
  emptyText: {
    textAlign: 'center',
    color: '#64748B',
    fontStyle: 'italic',
    marginTop: 14,
    fontSize: 16,
  },
  articleCard: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#1E40AF',
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  articleImage: {
    width: width * 0.35,
    height: 120,
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
    resizeMode: 'cover',
  },
  articleContent: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  articleTitle: {
    fontWeight: '600',
    fontSize: 18,
    color: '#1E3A8A',
  },
  articleDesc: {
    fontSize: 14,
    color: '#475569',
    marginTop: 4,
  },
  articleDate: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 6,
    fontStyle: 'italic',
  },
});
