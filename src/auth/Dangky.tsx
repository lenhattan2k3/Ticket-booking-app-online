import React, { useState } from 'react';
import {
  View, TextInput, Text, TouchableOpacity, Alert, StyleSheet, ActivityIndicator,
} from 'react-native';
import auth from '@react-native-firebase/auth';
import database from '@react-native-firebase/database';

const Dangky = ({ navigation }: { navigation: any }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<'user' | 'admin'>('user');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (!email.trim() || !password.trim() || !confirmPassword.trim()) {
      Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ thông tin.');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Lỗi', 'Mật khẩu không khớp!');
      return;
    }
    setLoading(true);
    try {
      const userCredential = await auth().createUserWithEmailAndPassword(email, password);
      const uid = userCredential.user.uid;

      await database().ref(`/users/${uid}`).set({
        email,
        role,
      });

      Alert.alert('Thành công', 'Đăng ký thành công! Vui lòng đăng nhập.');
      navigation.replace('Dangnhap');
    } catch (error: any) {
      Alert.alert('Lỗi đăng ký', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Đăng ký</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        autoCapitalize="none"
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <TextInput
        style={styles.input}
        placeholder="Mật khẩu"
        value={password}
        secureTextEntry
        onChangeText={setPassword}
      />

      <TextInput
        style={styles.input}
        placeholder="Xác nhận mật khẩu"
        value={confirmPassword}
        secureTextEntry
        onChangeText={setConfirmPassword}
      />

      <Text style={styles.label}>Chọn vai trò:</Text>
      <View style={styles.roleContainer}>
        <TouchableOpacity
          style={[styles.roleButton, role === 'user' && styles.roleSelected]}
          onPress={() => setRole('user')}
        >
          <Text style={[styles.roleText, role === 'user' ? { color: 'white' } : { color: '#000' }]}>Người dùng</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.roleButton, role === 'admin' && styles.roleSelected]}
          onPress={() => setRole('admin')}
        >
          <Text style={[styles.roleText, role === 'admin' ? { color: 'white' } : { color: '#000' }]}>Admin</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleRegister} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.buttonText}>Đăng ký</Text>}
      </TouchableOpacity>

      <TouchableOpacity style={styles.link} onPress={() => navigation.navigate('Dangnhap')}>
        <Text style={styles.linkText}>Đã có tài khoản? Đăng nhập</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 26, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: {
    borderWidth: 1, borderColor: '#ccc', padding: 12, borderRadius: 8, marginBottom: 12, backgroundColor: '#fff',
  },
  label: { fontWeight: 'bold', marginBottom: 8 },
  roleContainer: { flexDirection: 'row', marginBottom: 20 },
  roleButton: {
    flex: 1, padding: 12, borderWidth: 1, borderColor: '#007BFF', borderRadius: 8, marginHorizontal: 5, alignItems: 'center',
  },
  roleSelected: { backgroundColor: '#007BFF' },
  roleText: { fontWeight: 'bold' },
  button: { backgroundColor: '#007BFF', padding: 14, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  link: { marginTop: 20, alignItems: 'center' },
  linkText: { color: '#007BFF', fontSize: 16 },
});

export default Dangky;
