import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Dangnhap from '../src/auth/Dangnhap';
import Dangky from '../src/auth/Dangky';
import Quenmatkhau from '../src/auth/Quenmatkhau';

const Stack = createNativeStackNavigator();

const AuthStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Dangnhap" component={Dangnhap} />
      <Stack.Screen name="Dangky" component={Dangky} />
      <Stack.Screen name="Quenmatkhau" component={Quenmatkhau} />
    </Stack.Navigator>
  );
};

export default AuthStack;
