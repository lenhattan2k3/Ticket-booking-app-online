import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const CaiDat = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Màn hình Cài đặt</Text>
    </View>
  );
};

export default CaiDat;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  text: {
    fontSize: 20,
    color: '#333',
  },
});