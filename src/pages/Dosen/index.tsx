import { useEffect, useState } from 'react';
import DosenForm from './DosenForm';
import DosenList from './DosenList';
import { getDosen } from '../../services/Api';
import type { DosenType } from '../../services/Api';

export default function DosenPage() {
  const [dosenList, setDosenList] = useState<DosenType[]>([]);

  const fetchJadwalDosen = async () => {
    try {
      const response = await getDosen();
      setDosenList(response.data);
    } catch (error) {
      console.error('Gagal mengambil data dosen:', error);
    }
  };

  useEffect(() => {
    fetchJadwalDosen();
  }, []);

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <div className="border-b border-gray-200 pb-4">
        <h2 className="text-2xl font-bold text-indigo-950">Manajemen Jadwal Dosen</h2>
        <p className="text-sm text-gray-500">Halaman pengelolaan jadwal tatap muka dan daring dosen (Fitur UTS SYTAMA).</p>
      </div>
      <DosenForm onSuccess={fetchJadwalDosen} />
      <DosenList data={dosenList} onRefresh={fetchJadwalDosen} />
    </div>
  );
}