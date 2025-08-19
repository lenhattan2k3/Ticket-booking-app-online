import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const DanhGiaChuyenDi = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Màn hình Đánh giá chuyến đi</Text>
    </View>
  );
};

export default DanhGiaChuyenDi;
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