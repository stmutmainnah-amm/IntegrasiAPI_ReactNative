// components/EmployeeCard.tsx
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Employee } from '../types/employee';

interface Props {
  item: Employee;
}

export const EmployeeCard = ({ item }: Props) => {
  let backgroundColor = '#ffffff';
    if (item.employee_age >= 50) backgroundColor = '#66BB6A'; 
    else if (item.employee_age >= 40) backgroundColor = '#FFF176'; 
    else if (item.employee_age >= 30) backgroundColor = '#4FC3F7'; 
    else if (item.employee_age >= 20) backgroundColor = '#FF8A80'; 

  return (
    <View style={[styles.card, { backgroundColor }]}>
      <View style={styles.cardContent}>
        <Text style={styles.name} numberOfLines={1} ellipsizeMode="tail">{item.employee_name}</Text>
        <Text style={styles.detail} numberOfLines={1}>Usia: {item.employee_age} thn</Text>
        <Text style={styles.detail} numberOfLines={1}>Gaji: ${item.employee_salary.toLocaleString()}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
      height: 120,
      paddingHorizontal: 18,
      borderRadius: 12,
      marginBottom: 14,
      marginHorizontal: 16,
    // Shadow untuk tampilan modern
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
  },
  cardContent: { flex: 1, justifyContent: 'center' },
    name: { fontSize: 17, fontWeight: '700', color: '#333' },
    detail: { fontSize: 14, color: '#666', marginTop: 6 }
});
