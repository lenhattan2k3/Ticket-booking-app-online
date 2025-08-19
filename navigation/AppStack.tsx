// navigation/AppStack.tsx
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Trangchu from '../src/home/Trangchu'; // Đảm bảo Trangchu đã được import
import Thongbao from '../src/home/Thongbao';
import Vecuatoi from '../src/home/Vecuatoi';
import Taikhoan from '../src/home/Taikhoan';
import TimKiem from '../src/home/TrangTimKiem'; // Import màn hình tìm kiếm
import Icon from 'react-native-vector-icons/Ionicons';

const Tab = createBottomTabNavigator();

const AppStack = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Trangchu') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Thongbao') {
            iconName = focused ? 'notifications' : 'notifications-outline';
          } else if (route.name === 'Vecuatoi') {
            iconName = focused ? 'document' : 'document-outline';
          } else if (route.name === 'Taikhoan') {
            iconName = focused ? 'person' : 'person-outline';
          } else if (route.name === 'TimKiem') {
            iconName = focused ? 'search' : 'search-outline';
          }

          return <Icon name={iconName as string} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#6200EE',
        tabBarInactiveTintColor: 'gray',
        headerShown: false,
      })}
    >
      <Tab.Screen name="Trangchu" component={Trangchu} /> {/* Trangchu được thêm vào tab */}
      <Tab.Screen name="Thongbao" component={Thongbao} />
      <Tab.Screen name="Vecuatoi" component={Vecuatoi} />
      <Tab.Screen name="Taikhoan" component={Taikhoan} />
      <Tab.Screen name="TimKiem" component={TimKiem} />
    </Tab.Navigator>
  );
};

export default AppStack;
