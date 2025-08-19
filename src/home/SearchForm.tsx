// components/SearchForm.tsx
import React, { useState } from 'react';
import { View, Text, TextInput, Switch, TouchableOpacity, StyleSheet } from 'react-native';

const SearchForm = () => {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState('');
  const [roundTrip, setRoundTrip] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nơi xuất phát</Text>
      <TextInput style={styles.input} value={from} onChangeText={setFrom} placeholder="Nhập nơi đi" />

      <Text style={styles.label}>Bạn muốn đi đâu?</Text>
      <TextInput style={styles.input} value={to} onChangeText={setTo} placeholder="Nhập nơi đến" />

      <Text style={styles.label}>Ngày đi</Text>
      <TextInput style={styles.input} value={date} onChangeText={setDate} placeholder="VD: 20/05/2025" />

      <View style={styles.switchRow}>
        <Text style={styles.label}>Khứ hồi</Text>
        <Switch value={roundTrip} onValueChange={setRoundTrip} />
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Tìm kiếm</Text>
      </TouchableOpacity>
    </View>
  );
};

export default SearchForm;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    margin: 16,
    borderRadius: 12,
    elevation: 5,
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#f1f5f9',
    borderRadius: 10,
    padding: 12,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  button: {
    backgroundColor: '#22c55e',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },
});
