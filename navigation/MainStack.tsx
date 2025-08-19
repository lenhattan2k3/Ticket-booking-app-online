import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import AdminStack from './AdminStack'; // Stack màn hình admin
import BottomTab from './BottomTab';   // Tab chính màn hình user



type Props = {
  userRole: string;
};

const Stack = createNativeStackNavigator();

const MainStack = ({ userRole }: Props) => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {userRole === 'admin' ? (
        <Stack.Screen name="AdminStack" component={AdminStack} />
      ) : (
        <Stack.Screen name="BottomTab" component={BottomTab} />
      )}
     
    </Stack.Navigator>
  );
};

export default MainStack;
