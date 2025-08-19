import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import the screens
import DiemThuong from '../src/home/acc/DiemThuong';
import UuDai from '../src/home/acc/UuDai'; // ✅ đúng nếu dùng default export


import GioiThieu from '../src/home/acc/GioiThieu';
import QuanLyThe from '../src/home/acc/QuanLyThe';
import DanhGiaChuyenDi from '../src/home/acc/DanhGiaChuyenDi';
import CaiDat from '../src/home/acc/CaiDat';
import HoTro from '../src/home/acc/HoTro';
import GopY from '../src/home/acc/GopY';
import NgonNgu from '../src/home/acc/NgonNgu';
import Taikhoan from '../src/home/Taikhoan';
import EditProfile from '../src/home/acc/EditProfile';
import ChuyenDi from '../src/home/acc/ChuyenDi';
import KhuyenMai from '../src/home/acc/KhuyenMai';

export type AccountStackParamList = {
   ChuyenDi: undefined;
  KhuyenMai: undefined;
  Taikhoan: undefined;
  DiemThuong: undefined;
  UuDai: undefined;
  GioiThieu: undefined;
  QuanLyThe: undefined;
  DanhGiaChuyenDi: undefined;
  CaiDat: undefined;
  HoTro: undefined;
  GopY: undefined;
  NgonNgu: undefined;
    EditProfile: undefined; // Đảm bảo rằng EditProfile được định nghĩa trong danh sách tham số
};

const Stack = createNativeStackNavigator<AccountStackParamList>();

const AccountFeatureStack: React.FC = () => {
  return (
    <Stack.Navigator initialRouteName="Taikhoan">
      <Stack.Screen name="Taikhoan" component={Taikhoan} options={{ title: 'Tài khoản' }} />
      <Stack.Screen name="DiemThuong" component={DiemThuong} options={{ title: 'Điểm thưởng' }} />
      <Stack.Screen name="UuDai" component={UuDai} options={{ title: 'Ưu đãi' }} />
      <Stack.Screen name="GioiThieu" component={GioiThieu} options={{ title: 'Giới thiệu' }} />
      <Stack.Screen name="QuanLyThe" component={QuanLyThe} options={{ title: 'Quản lý thẻ' }} />
      <Stack.Screen name="DanhGiaChuyenDi" component={DanhGiaChuyenDi} options={{ title: 'Đánh giá chuyến đi' }} />
      <Stack.Screen name="CaiDat" component={CaiDat} options={{ title: 'Cài đặt' }} />
      <Stack.Screen name="HoTro" component={HoTro} options={{ title: 'Hỗ trợ' }} />
      <Stack.Screen name="GopY" component={GopY} options={{ title: 'Góp ý' }} />
      <Stack.Screen name="NgonNgu" component={NgonNgu} options={{ title: 'Ngôn ngữ' }} />
      <Stack.Screen name="ChuyenDi" component={ChuyenDi} options={{ title: 'Chuyến đi' }} />
<Stack.Screen name="KhuyenMai" component={KhuyenMai} options={{ title: 'Khuyến mãi' }} />
       
    </Stack.Navigator>
  );
};

export default AccountFeatureStack;
