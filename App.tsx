import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { ActivityIndicator, View } from 'react-native';
import auth from '@react-native-firebase/auth';
import database from '@react-native-firebase/database';

import MainStack from './navigation/MainStack';

const App = () => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = auth().onAuthStateChanged(async (userAuth) => {
      if (userAuth) {
        setUser(userAuth);
        try {
          const snapshot = await database().ref(`/users/${userAuth.uid}`).once('value');
          const userData = snapshot.val();
          if (userData && userData.role) {
            setRole(userData.role);
          } else {
            setRole(null);
          }
        } catch (error) {
          console.log('Error fetching user role:', error);
          setRole(null);
        }
      } else {
        setUser(null);
        setRole(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#007BFF" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {user && role ? (
        <MainStack userRole={role} />
      ) : (
        <MainStack userRole="" /> // Hoặc AuthStack nếu bạn có
      )}
    </NavigationContainer>
  );
};

export default App;
