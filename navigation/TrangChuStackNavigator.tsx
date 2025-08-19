// src/navigation/TrangChuStackNavigator.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Trangchu from '../src/home/Trangchu';
import Chitietbaiviet from '../src/home/chitietbaiviet';


export type StackParamList = {
  Trangchu: undefined;
  Chitiet: { baiviet: BaivietType }; // baiviet được truyền khi điều hướng
};

export type BaivietType = {
  id: string;
  title: string;
  detail: string;
  imageUrl: string;
  createdAt: any; // Firebase Timestamp
};

const Stack = createNativeStackNavigator<StackParamList>();

const TrangChuStackNavigator = () => {
  return (
    <Stack.Navigator initialRouteName="Trangchu" screenOptions={{ headerShown: true }}>
      <Stack.Screen
        name="Trangchu"
        component={Trangchu}
        options={{ title: 'Trang Chủ' }}
      />
      <Stack.Screen
        name="Chitiet"
        component={Chitietbaiviet}
        options={{ title: 'Chi Tiết Bài Viết' }}
      />
    </Stack.Navigator>
  );
};

export default TrangChuStackNavigator;
