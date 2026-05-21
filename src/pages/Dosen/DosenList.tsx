import { useState } from 'react';
import { deleteDosen } from '../../services/Api';
import type { DosenType } from '../../services/Api';
import { Search } from 'lucide-react';

interface DosenListProps {
  data: DosenType[];
  onRefresh: () => void;
}

export default function DosenList({ data, onRefresh }: DosenListProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleDelete = async (id?: number) => {
    if (!id) return;
    if (window.confirm('Yakin ingin menghapus jadwal kuliah ini?')) {
      try {
        await deleteDosen(id);
        alert('Jadwal berhasil dihapus!');
        onRefresh();
      } catch (error) {
        console.error(error);
        alert('Gagal menghapus data');
      }
    }
  };

  const filteredData = data.filter((dosen) =>
    dosen.nidn?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
      <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h3 className="text-lg font-semibold text-indigo-900">📋 Daftar Jadwal Kuliah Dosen</h3>
        <div className="relative max-w-xs w-full">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
            <Search size={16} />
          </span>
          <input
            type="text"
            placeholder="Cari berdasarkan NIDN..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-indigo-500 bg-white text-gray-800 shadow-sm"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-indigo-50 text-indigo-900 text-sm font-semibold border-b border-gray-200">
              <th className="px-6 py-3">NIDN</th>
              <th className="px-6 py-3">Nama Dosen</th>
              <th className="px-6 py-3">Kontak (Email/HP)</th> {/* ✨ Kolom Baru */}
              <th className="px-6 py-3">Prodi</th>          {/* ✨ Kolom Baru */}
              <th className="px-6 py-3">Mata Kuliah</th>
              <th className="px-6 py-3">Jadwal & Lokasi</th>
              <th className="px-6 py-3">Metode</th>
              <th className="px-6 py-3 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="text-sm text-gray-700 divide-y divide-gray-100">
            {filteredData.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-6 py-8 text-center text-gray-400 italic bg-gray-50">
                  {searchTerm ? `Tidak ada data dengan NIDN "${searchTerm}"` : 'Belum ada data tersimpan.'}
                </td>
              </tr>
            ) : (
              filteredData.map((dosen) => (
                <tr key={dosen.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 font-mono font-semibold text-indigo-600">{dosen.nidn}</td>
                  <td className="px-6 py-4 font-medium text-gray-900">{dosen.namaDosen}</td>
                  <td className="px-6 py-4 text-xs">
                    <div className="font-semibold text-gray-600">{dosen.email}</div>
                    <div className="text-gray-400">{dosen.noHp}</div>
                  </td>
                  <td className="px-6 py-4">{dosen.programStudi}</td>
                  <td className="px-6 py-4">{dosen.mataKuliah} <span className="text-gray-400 font-mono">({dosen.kelas})</span></td>
                  <td className="px-6 py-4 text-xs">
                    <span className="block font-semibold text-gray-600">{dosen.hari}, {dosen.tanggal}</span>
                    <span className="text-gray-400">{dosen.gedung} Lt.{dosen.lantai} - {dosen.jam} WIB</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      dosen.metode === 'Online' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}>
                      {dosen.metode === 'Online' ? '🌐 Online' : '🏢 Offline'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button onClick={() => handleDelete(dosen.id)} className="bg-rose-500 hover:bg-rose-600 text-white text-xs font-medium px-3 py-1.5 rounded transition-all shadow-sm">
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}