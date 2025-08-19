import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Vecuatoi from '../src/home/Vecuatoi'; // hoặc đúng đường dẫn

const Stack = createStackNavigator();

const VecuatoiStackNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Vé của tôi" component={Vecuatoi} />
    </Stack.Navigator>
  );
};

export default VecuatoiStackNavigator;
