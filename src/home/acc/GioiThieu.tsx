import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const GioiThieu = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Màn hình Giới thiệu nhận quà</Text>
    </View>
  );
};

export default GioiThieu;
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