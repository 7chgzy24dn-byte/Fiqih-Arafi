import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMataKuliah, deleteMataKuliah } from '@/services/Api';
import type { MataKuliah } from '@/types/MataKuliah';

export default function MataKuliahList() {
  const [matkuls, setMatkuls] = useState<MataKuliah[]>([]);
  
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const fetchMatkul = async () => {
    try {
      const response = await getMataKuliah();
      setMatkuls(response.data.data); 
    } catch (error) {
      console.error('Gagal mengambil data:', error);
    }
  };

  useEffect(() => {
    fetchMatkul();
  }, []);

  const handleDelete = async (id: string, nama: string) => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus mata kuliah ${nama}?`)) {
      try {
        await deleteMataKuliah(id);
        alert('Data berhasil dihapus.');
        fetchMatkul(); 
      } catch (error) {
        alert('Gagal menghapus data.');
      }
    }
  };

  const totalPages = Math.ceil(matkuls.length / itemsPerPage);
  const pageData = matkuls.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="w-full">
      {/* Container tabel persis Mahasiswa */}
      <div className="overflow-x-auto rounded-lg shadow border">
        <table className="min-w-full text-sm text-left">
          <thead className="bg-gray-100 text-gray-700 uppercase">
            <tr>
              <th className="px-4 py-3 border">Kode</th>
              <th className="px-4 py-3 border">Nama Mata Kuliah</th>
              <th className="px-4 py-3 border">SKS</th>
              <th className="px-4 py-3 border">Semester</th>
              <th className="px-4 py-3 border">Jurusan</th>
              <th className="px-4 py-3 border text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="text-gray-800">
            {pageData.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-4 py-2 border">{item.kode}</td>
                <td className="px-4 py-2 border">{item.nama}</td>
                <td className="px-4 py-2 border">{item.sks}</td>
                <td className="px-4 py-2 border">{item.semester}</td>
                <td className="px-4 py-2 border">{item.jurusan}</td>
                <td className="px-4 py-2 border text-center space-x-3">
                  <Link to={`/matakuliah/edit/${item.id}`} className="text-sm text-indigo-600 hover:text-indigo-800 font-medium">Edit</Link>
                  <button onClick={() => handleDelete(item.id, item.nama)} className="text-sm text-red-600 hover:text-red-800 font-medium">Hapus</button>
                </td>
              </tr>
            ))}
            
            {/* Tampilan kalau data kosong */}
            {pageData.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center py-4 text-gray-500">
                  Tidak ada data mata kuliah.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end items-center gap-2 mt-4">
        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`w-8 h-8 rounded ${
              currentPage === i + 1
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-800 border'
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}