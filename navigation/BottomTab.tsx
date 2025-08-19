import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import TimKiem from '../src/home/TrangTimKiem';
import AccountFeatureStack from './AccountFeatureStack';
import ThongBaoStackNavigator from './ThongBaoStackNavigator';
import VecuatoiStackNavigator from './vecuatoiStackNavigator';
import TrangChuStackNavigator from './TrangChuStackNavigator';
const Tab = createBottomTabNavigator();

const BottomTab = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ color, size }) => {
          const icons: { [key: string]: string } = {
            'Trang chủ': '📝',
            'Tìm kiếm': '',
            'Vé của tôi': '',
            'Thông báo': '',
            'Tài khoản': '',
          };
          return <Icon name={icons[route.name]} size={size} color={color} />;
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Trang chủ" component={TrangChuStackNavigator } />
      <Tab.Screen name="Tìm kiếm" component={TimKiem} />
      <Tab.Screen name="Vé của tôi" component={VecuatoiStackNavigator} />
      <Tab.Screen name="Thông báo" component={ThongBaoStackNavigator} />
      <Tab.Screen name="Tài khoản" component={AccountFeatureStack} />
    </Tab.Navigator>
  );
};

export default BottomTab;
