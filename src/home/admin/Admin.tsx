import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import auth from '@react-native-firebase/auth';
import { Portal, Dialog, Button, Provider as PaperProvider } from 'react-native-paper';

// Định nghĩa kiểu param list của stack admin, thêm Thongbaoadmin
type AdminStackParamList = {
  Admin: undefined;
  ThemBaiViet: undefined;
  ThemChuyen: undefined;
  Thongbaoadmin: undefined;  // Thêm đây
};

const AdminContent = () => {
  const navigation = useNavigation<NavigationProp<AdminStackParamList>>();
  const [dialogVisible, setDialogVisible] = useState(false);

  const handleSignOut = () => {
    auth()
      .signOut()
      .then(() => {
        setDialogVisible(true);
      })
      .catch(error => {
        Alert.alert('Lỗi', 'Lỗi đăng xuất: ' + error.message);
      });
  };

  const handleCloseDialog = () => {
    setDialogVisible(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Admin Vé Xe Rẻ</Text>
      <Text style={styles.subtitle}>Chào mừng bạn đến với trang quản trị!</Text>

      <TouchableOpacity
        style={[styles.button, styles.primaryButton]}
        onPress={() => navigation.navigate('ThemBaiViet')}
      >
        <Text style={styles.buttonText}>📝 Thêm Bài Viết</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.secondaryButton]}
        onPress={() => navigation.navigate('ThemChuyen')}
      >
        <Text style={styles.buttonText}>🚌 Thêm Chuyến</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.infoButton]}
        onPress={() => navigation.navigate('Thongbaoadmin')} // Chuyển sang màn hình Thongbaoadmin
      >
        <Text style={styles.buttonText}>🔔 Thông báo</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, styles.logoutButton]}
        onPress={handleSignOut}
      >
        <Text style={styles.buttonText}>🚪 Đăng xuất</Text>
      </TouchableOpacity>

      <Portal>
        <Dialog visible={dialogVisible} onDismiss={handleCloseDialog}>
          <Dialog.Title style={{ color: 'red' }}>Thông báo</Dialog.Title>
          <Dialog.Content>
            <Text style={{ color: 'red', fontSize: 16, fontWeight: 'bold' }}>
              Đăng xuất thành công!
            </Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={handleCloseDialog} textColor="#D32F2F">
              Đóng
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </View>
  );
};

const Admin = () => {
  return (
    <PaperProvider>
      <AdminContent />
    </PaperProvider>
  );
};

export default Admin;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0D47A1',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: '#BBDEFB',
    marginBottom: 40,
    textAlign: 'center',
  },
  button: {
    width: '85%',
    paddingVertical: 16,
    paddingHorizontal: 30,
    borderRadius: 14,
    marginBottom: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
    elevation: 5,
  },
  primaryButton: {
    backgroundColor: '#42A5F5',
  },
  secondaryButton: {
    backgroundColor: '#1E88E5',
  },
  infoButton: {
    backgroundColor: '#FFA726',
  },
  logoutButton: {
    backgroundColor: '#EF5350',
  },
  buttonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '700',
  },
});
