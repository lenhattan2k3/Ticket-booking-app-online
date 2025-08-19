import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  ScrollView,
  ActivityIndicator,
  FlatList,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { launchImageLibrary } from 'react-native-image-picker';
import firestore from '@react-native-firebase/firestore';
import storage from '@react-native-firebase/storage';
import { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';

type BaiViet = {
  id: string;
  title: string;
  detail: string;
  imageUrl: string;
  createdAt: FirebaseFirestoreTypes.Timestamp | null;
};

const ThemBaiViet = () => {
  const [title, setTitle] = useState('');
  const [detail, setDetail] = useState('');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [baivietList, setBaivietList] = useState<BaiViet[]>([]);

  const [isTitleFocused, setIsTitleFocused] = useState(false);
  const [isDetailFocused, setIsDetailFocused] = useState(false);

  const pickImage = async () => {
    const result = await launchImageLibrary({
      mediaType: 'photo',
      quality: 0.7,
    });
    if (result.assets && result.assets.length > 0) {
      setImageUri(result.assets[0].uri || null);
    }
  };

  const uploadImage = async (uri: string): Promise<string> => {
    if (!uri) return '';
    const filename = uri.substring(uri.lastIndexOf('/') + 1);
    const uploadUri = Platform.OS === 'ios' ? uri.replace('file://', '') : uri;
    const reference = storage().ref(`baiviet/${filename}`);
    await reference.putFile(uploadUri);
    return await reference.getDownloadURL();
  };

  const handleSave = async () => {
    if (!title.trim() || !detail.trim()) {
      Alert.alert('⚠️ Thiếu thông tin', 'Vui lòng nhập tiêu đề và nội dung.');
      return;
    }

    setUploading(true);
    try {
      let imageUrl = '';
      if (imageUri) imageUrl = await uploadImage(imageUri);

      await firestore().collection('baiviet').add({
        title,
        detail,
        imageUrl,
        createdAt: firestore.FieldValue.serverTimestamp(),
      });

      Alert.alert('✅ Thành công', 'Bài viết đã được thêm.');
      setTitle('');
      setDetail('');
      setImageUri(null);
    } catch (error: any) {
      Alert.alert('❌ Lỗi', 'Không thể thêm bài viết: ' + error.message);
    } finally {
      setUploading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = firestore()
      .collection('baiviet')
      .orderBy('createdAt', 'desc')
      .onSnapshot(snapshot => {
        const posts: BaiViet[] = snapshot.docs.map(doc => ({
          id: doc.id,
          ...(doc.data() as Omit<BaiViet, 'id'>),
        }));
        setBaivietList(posts);
      });

    return () => unsubscribe();
  }, []);

  return (
    <LinearGradient
      colors={['#F4F4F9', '#F4F4F9', '#33CCFF']}// Gradient nền dịu mắt
      style={styles.gradientContainer}
    >
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>📝 Thêm bài viết mới</Text>

        <Text style={styles.label}>🧑‍✈️ Tiêu đề</Text>
        <View
          style={[
            styles.inputWrapper,
            isTitleFocused && styles.inputWrapperFocused,
          ]}
        >
          <TextInput
            style={[styles.input, { flex: 1 }]}
            placeholder="Nhập tiêu đề..."
            value={title}
            onChangeText={setTitle}
            onFocus={() => setIsTitleFocused(true)}
            onBlur={() => setIsTitleFocused(false)}
            placeholderTextColor="#5e819d"
            underlineColorAndroid="transparent"
            selectionColor="#26c6da"
          />
        </View>

        <Text style={styles.label}>🗓️ Nội dung</Text>
        <View
          style={[
            styles.inputWrapper,
            { height: 140, paddingVertical: 14 },
            isDetailFocused && styles.inputWrapperFocused,
          ]}
        >
          <TextInput
            style={[styles.input, { flex: 1, height: '100%', textAlignVertical: 'top' }]}
            placeholder="Nhập chi tiết bài viết..."
            value={detail}
            onChangeText={setDetail}
            multiline
            onFocus={() => setIsDetailFocused(true)}
            onBlur={() => setIsDetailFocused(false)}
            placeholderTextColor="#5e819d"
            underlineColorAndroid="transparent"
            selectionColor="#26c6da"
          />
        </View>

        <TouchableOpacity style={styles.pickButton} onPress={pickImage} activeOpacity={0.8}>
          <Text style={styles.pickText}>🖼️ Chọn ảnh</Text>
        </TouchableOpacity>

        {imageUri && <Image source={{ uri: imageUri }} style={styles.previewImage} />}

        {uploading ? (
          <ActivityIndicator size="large" color="#26c6da" style={{ marginVertical: 20 }} />
        ) : (
          <TouchableOpacity style={styles.saveButton} onPress={handleSave} activeOpacity={0.9}>
            <Text style={styles.saveText}>📚 Lưu bài viết</Text>
          </TouchableOpacity>
        )}

        <Text style={[styles.heading, { marginTop: 40, color: '#1d3557' }]}>📚 Bài viết đã lưu</Text>

        <FlatList
          data={baivietList}
          keyExtractor={item => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text style={styles.cardDetail}>{item.detail}</Text>
              {item.imageUrl ? (
                <Image source={{ uri: item.imageUrl }} style={styles.cardImage} />
              ) : null}
              {item.createdAt ? (
                <Text style={styles.timestamp}>
                  🕒 {item.createdAt.toDate().toLocaleString()}
                </Text>
              ) : null}
            </View>
          )}
        />
      </ScrollView>
    </LinearGradient>
  );
};

export default ThemBaiViet;

const styles = StyleSheet.create({
  gradientContainer: {
    flex: 1,
  },
  container: {
    padding: 24,
    paddingBottom: 40,
  },
  heading: {
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 18,
    color: '#1d3557', // Màu xanh navy đậm, dịu mắt
    textAlign: 'center',
    textShadowColor: '#0003',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  label: {
    fontSize: 18,
    marginTop: 14,
    marginBottom: 8,
    color: '#2a4d69', // xanh đậm nhẹ nhàng
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  inputWrapper: {
    backgroundColor: '#e0f7fa', // nền xanh nhạt dịu mắt
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#80deea', // viền xanh nhẹ
    paddingHorizontal: 18,
    paddingVertical: 14,
    marginBottom: 16,
    shadowColor: '#4db6ac',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
  },
  inputWrapperFocused: {
    borderColor: '#26c6da', // viền đậm hơn khi focus
    shadowColor: '#26c6da',
    shadowOpacity: 0.35,
    shadowRadius: 16,
  },
  input: {
    fontSize: 17,
    color: '#1d3557', // chữ xanh đậm
    fontWeight: '600',
  },
  pickButton: {
    backgroundColor: '#b2ebf2', // xanh nhạt dịu mắt
    paddingVertical: 14,
    borderRadius: 18,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 12,
    shadowColor: '#0288d1',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },
  pickText: {
    fontSize: 18,
    color: '#0288d1', // xanh đậm
    fontWeight: '700',
  },
  saveButton: {
    backgroundColor: '#0288d1', // xanh đậm
    paddingVertical: 16,
    borderRadius: 22,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#0288d1',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 16,
    elevation: 8,
  },
  saveText: {
    color: '#e0f7fa', // chữ xanh nhạt sáng
    fontSize: 19,
    fontWeight: '800',
    letterSpacing: 1,
  },
  previewImage: {
    width: '100%',
    height: 220,
    marginTop: 16,
    borderRadius: 20,
    resizeMode: 'cover',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  card: {
    backgroundColor: '#e0f7facc', // xanh nhạt trong suốt nhẹ
    borderRadius: 20,
    padding: 20,
    marginTop: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 8,
    color: '#1d3557', // xanh đậm
  },
  cardDetail: {
    fontSize: 16,
    fontWeight: '600',
    color: '#3a5068', // xanh nhẹ
    marginBottom: 12,
  },
  cardImage: {
    width: '100%',
    height: 180,
    borderRadius: 16,
    resizeMode: 'cover',
    marginBottom: 12,
  },
  timestamp: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6a8caf', // xanh xám dịu nhẹ
    textAlign: 'right',
  },
});
