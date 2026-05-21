import axios from 'axios';

export interface MahasiswaType {
  nim: string;
  nama: string;
  jurusan: string;
}

export interface MataKuliahType {
  id: number;
  namaMatkul: string;
  sks: number;
}

// ✨ Tipe Data Dosen UTS - Sudah ditambah field baru untuk sinkronisasi fitur
export interface DosenType {
  id?: number;
  nidn: string;
  namaDosen: string;
  email: string;        // ✨ Baru
  noHp: string;         // ✨ Baru
  programStudi: string; // ✨ Baru
  mataKuliah: string;
  kelas: string;
  gedung: string;
  lantai: number;
  hari: string;
  tanggal: string;
  jam: string;
  metode: 'Online' | 'Offline';
}

export const api = axios.create({
  baseURL: 'http://localhost:3124',
  headers: { 'Content-Type': 'application/json' },
});

// Services Mahasiswa
export const getMahasiswa = () => api.get<MahasiswaType[]>('/mahasiswa');
export const getMahasiswaByNim = (nim: string) => api.get<MahasiswaType>(`/mahasiswa/${nim}`);
export const createMahasiswa = (data: MahasiswaType) => api.post('/mahasiswa', data);

// Services Mata Kuliah
export const getMataKuliah = () => api.get<MataKuliahType[]>('/matakuliah');
export const getMataKuliahById = (id: number) => api.get<MataKuliahType>(`/matakuliah/${id}`);
export const createMataKuliah = (data: any) => api.post('/matakuliah', data);
export const updateMataKuliah = (id: number, data: any) => api.put(`/matakuliah/${id}`, data);
export const deleteMataKuliah = (id: number) => api.delete(`/matakuliah/${id}`);

// Services Dosen
export const getDosen = () => api.get<DosenType[]>('/jadwal-dosen');
export const getDosenById = (id: number) => api.get<DosenType>(`/jadwal-dosen/${id}`);
export const createDosen = (data: DosenType) => api.post('/jadwal-dosen', data);
export const updateDosen = (id: number, data: DosenType) => api.put(`/jadwal-dosen/${id}`, data);
export const deleteDosen = (id: number) => api.delete(`/jadwal-dosen/${id}`);