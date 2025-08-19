import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Admin from '../src/home/admin/Admin';
import ThemBaiViet from '../src/home/admin/ThemBaiViet';
import ThemChuyen from '../src/home/admin/ThemChuyen';
import Thongbaoadmin from '../src/home/admin/Thongbaoadmin';

type AdminStackParamList = {
  Admin: undefined;
  ThemBaiViet: undefined;
  ThemChuyen: undefined;
  Thongbaoadmin: undefined;
};

const Stack = createNativeStackNavigator<AdminStackParamList>();

const AdminStack = () => {
  return (
    <Stack.Navigator initialRouteName="Admin" screenOptions={{ headerShown: true }}>
      <Stack.Screen name="Admin" component={Admin} options={{ title: 'Trang Quản Trị' }} />
      <Stack.Screen name="ThemBaiViet" component={ThemBaiViet} options={{ title: 'Thêm Bài Viết' }} />
      <Stack.Screen name="ThemChuyen" component={ThemChuyen} options={{ title: 'Thêm Chuyến' }} />
      <Stack.Screen name="Thongbaoadmin" component={Thongbaoadmin} options={{ title: 'Thông Báo Quản Trị' }} />
    </Stack.Navigator>
  );
};

export default AdminStack;
