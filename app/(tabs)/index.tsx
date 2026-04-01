// app/(tabs)/index.tsx
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

// Import dari folder luar
import { EmployeeCard } from '../../components/EmployeeCard';
import { fetchEmployees as fetchEmployeesApi } from '../../services/api';
import { Employee } from '../../types/employee';

export default function HomeScreen() {
  // hanya menampilkan karyawan dengan gaji > 500.000
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);
  const MIN_SALARY = 500000;

  // mengambil data (dipindah ke services/api.ts)
  const loadEmployees = async (force = false) => {
    setLoading(true);
    setError(false);
    try {
      const data = await fetchEmployeesApi(force);
      // hanya tampilkan karyawan dengan gaji > MIN_SALARY
      setEmployees(data.filter((e) => e.employee_salary > MIN_SALARY));
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  // Pembantu muat ulang: lakukan beberapa fetch paksa secara berurutan dan gunakan hasil terakhir
  const reloadMultiple = async (times: number) => {
    setLoading(true);
    setError(false);
    try {
      let lastData: Employee[] = [];
      for (let i = 0; i < times; i++) {
        const data = await fetchEmployeesApi(true);
        lastData = data;
      }
      setEmployees(lastData.filter((e) => e.employee_salary > MIN_SALARY));
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);


  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.infoText}>Memuat data...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Terjadi kesalahan koneksi</Text>
        <TouchableOpacity style={styles.button} onPress={() => loadEmployees()}>
          <Text style={styles.buttonText}>Coba Lagi</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Kondisi kosong: ketika tidak memuat, tidak ada error, tetapi tidak ada pegawai yang sesuai
  if (!loading && !error && employees.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.infoText}>Tidak ada pegawai dengan gaji &gt; {MIN_SALARY.toLocaleString()}</Text>
        <TouchableOpacity style={[styles.button, { marginTop: 12 }]} onPress={() => reloadMultiple(3)}>
          <Text style={styles.buttonText}>Muat Ulang</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Gaji {'>'} {MIN_SALARY.toLocaleString()}</Text>
        <TouchableOpacity style={styles.refreshBtn} onPress={() => reloadMultiple(3)}>
          <Text style={styles.refreshBtnText}>Muat Ulang</Text>
        </TouchableOpacity>
      </View>

      <FlatList<Employee>
        data={employees}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <EmployeeCard item={item} />}
        ListEmptyComponent={<Text style={styles.centerText}>Data tidak ditemukan</Text>}
        contentContainerStyle={{ paddingBottom: 28, paddingTop: 12, paddingHorizontal: 12 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  headerRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 18,
    backgroundColor: '#fff'
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold'
  },
  infoText: {
    marginTop: 10,
    color: '#666'
  },
  errorText: {
    color: 'red',
    marginBottom: 15
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 12, borderRadius: 8
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold'
  },
  centerText: {
    textAlign: 'center',
    marginTop: 50,
    color: '#999'
  }
  , refreshBtn: {
    backgroundColor: '#34C759',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8
  }
  , refreshBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600'
  }
});