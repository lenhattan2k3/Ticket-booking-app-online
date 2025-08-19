import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Thongbao from '../src/home/Thongbao';
import ChuyenDi from '../src/home/acc/ChuyenDi';
import KhuyenMai from '../src/home/acc/KhuyenMai';

export type ThongBaoStackParamList = {
  Thongbao: undefined;
  ChuyenDi: undefined;
  KhuyenMai: undefined;
};

const Stack = createStackNavigator<ThongBaoStackParamList>();

const ThongBaoStackNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="Thongbao" screenOptions={{ headerShown: true }}>
      <Stack.Screen name="Thongbao" component={Thongbao} options={{ headerShown: false }} />
      <Stack.Screen name="ChuyenDi" component={ChuyenDi} />
      <Stack.Screen name="KhuyenMai" component={KhuyenMai} />
    </Stack.Navigator>
  );
};

export default ThongBaoStackNavigator;