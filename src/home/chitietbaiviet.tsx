// src/home/chitietbaiviet.tsx
import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import type { StackParamList } from '../../navigation/TrangChuStackNavigator';

type ChitietRouteProp = RouteProp<StackParamList, 'Chitiet'>;

type Props = {
  route: ChitietRouteProp;
};

const Chitietbaiviet: React.FC<Props> = ({ route }) => {
  const { baiviet } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{baiviet.title}</Text>
      <Image source={{ uri: baiviet.imageUrl }} style={styles.image} />
      <Text style={styles.detail}>{baiviet.detail}</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 16,
  },
  detail: {
    fontSize: 16,
    lineHeight: 22,
  },
});

export default Chitietbaiviet;
