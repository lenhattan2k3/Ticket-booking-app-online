import React from 'react';
import { View, Text, TouchableOpacity, Linking, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

const HoTro = () => {
  const sendEmail = () => {
    const email = 'lenhattan.280303@gmail.com';
    const subject = 'Yêu cầu hỗ trợ';
    const body = 'Xin chào, tôi cần hỗ trợ về...';
    const url = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    Linking.openURL(url).catch(err => console.error('Lỗi mở email:', err));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📩 Hỗ trợ khách hàng</Text>
      <Text style={styles.description}>
        Nếu bạn gặp vấn đề khi sử dụng ứng dụng, vui lòng liên hệ với chúng tôi qua email dưới đây.
      </Text>

      <TouchableOpacity style={styles.button} onPress={sendEmail}>
        <Icon name="" size={24} color="#fff" style={{ marginRight: 10 }} />
        <Text style={styles.buttonText}>📨Gửi Email Hỗ Trợ</Text>
      </TouchableOpacity>
    </View>
  );
};

export default HoTro;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f6fc',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 15,
    color: '#2c3e50',
  },
  description: {
    fontSize: 16,
    color: '#34495e',
    textAlign: 'center',
    marginBottom: 30,
    paddingHorizontal: 10,
  },
  button: {
    flexDirection: 'row',
    backgroundColor: '#3498db',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
  },
});
