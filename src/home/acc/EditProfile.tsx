// EditProfile.tsx
import React, { useState } from 'react';
import { View, TextInput, Button, Alert, Text } from 'react-native';
import auth from '@react-native-firebase/auth';

const EditProfile = () => {
  const [name, setName] = useState<string>('');  // Lưu trữ tên người dùng
  const user = auth().currentUser;

  const handleSave = async () => {
    if (user) {
      try {
        // Cập nhật tên của người dùng
        await user.updateProfile({
          displayName: name,  // Cập nhật tên hiển thị
        });
        Alert.alert('Thông báo', 'Cập nhật thành công');
      } catch (error) {
        Alert.alert('Lỗi', 'Không thể cập nhật thông tin');
      }
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
      <Text style={{ fontSize: 18, marginBottom: 20 }}>Chỉnh sửa tên</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Nhập tên mới"
        style={{
          height: 40,
          borderColor: '#ccc',
          borderWidth: 1,
          borderRadius: 5,
          width: '100%',
          marginBottom: 20,
          paddingLeft: 10,
        }}
      />
      <Button title="Lưu" onPress={handleSave} />
    </View>
  );
};

export default EditProfile;
