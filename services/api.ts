// services/api.ts
import { ApiResponse, Employee } from '../types/employee';

// Cache sederhana di memori untuk mempercepat muatan berikutnya selama sesi aplikasi.
// Strategi stale-while-revalidate: kembalikan data cache segera, lalu perbarui di latar belakang jika sudah kadaluarsa.
let cache: { ts: number; data: Employee[] } | null = null;
const STALE_MS = 30 * 1000; // 30 seconds stale threshold (tweakable)

async function fetchFromNetwork(): Promise<Employee[]> {
  const response = await fetch('https://dummy.restapiexample.com/api/v1/employees');
  const json: ApiResponse = await response.json();
  cache = { ts: Date.now(), data: json.data };
  return json.data;
}

export async function fetchEmployees(forceRefresh = false): Promise<Employee[]> {
  // If we have recent cache and not forcing, return immediately
  if (cache && !forceRefresh && Date.now() - cache.ts < STALE_MS) {
    return cache.data;
  }

  // Jika ada cache tetapi sudah kadaluarsa dan tidak dipaksa, kembalikan cache segera
  // dan lakukan refresh di latar belakang agar UI tetap responsif
  if (cache && !forceRefresh) {
    // mulai refresh di latar belakang tanpa menunggu hasil
    fetchFromNetwork().catch(() => {
      /* abaikan error pada refresh latar belakang */
    });
    return cache.data;
  }

  // Jika tidak ada cache atau sedang dipaksa refresh, ambil dari jaringan dan kembalikan
  return await fetchFromNetwork();
}


