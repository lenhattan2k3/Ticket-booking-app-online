import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { ActivityIndicator, View } from 'react-native';
import auth from '@react-native-firebase/auth';
import database from '@react-native-firebase/database';

import MainStack from './MainStack'; // Quản lý màn hình chính dựa trên role
import AuthStack from './AuthStack'; // Màn hình đăng nhập, đăng ký, quên mật khẩu

const AppNavigator = () => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged(async (userAuth) => {
      if (userAuth) {
        setUser(userAuth);
        // Lấy role user từ Firebase Realtime Database
        const snapshot = await database().ref(`/users/${userAuth.uid}`).once('value');
        const userData = snapshot.val();
        setRole(userData?.role || 'user'); // mặc định là user nếu không có role
      } else {
        setUser(null);
        setRole(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <View style={{ flex:1, justifyContent:'center', alignItems:'center' }}>
        <ActivityIndicator size="large" color="#007bff" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {user && role ? (
        <MainStack userRole={role} />
      ) : (
        <AuthStack />
      )}
    </NavigationContainer>
  );
};

export default AppNavigator;
