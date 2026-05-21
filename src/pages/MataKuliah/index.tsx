import { Link, Outlet } from 'react-router-dom';

export default function MataKuliahLayout() {
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Manajemen Mata Kuliah</h1>
        <Link 
          to="/matakuliah/new" 
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded font-medium transition-colors flex items-center gap-2"
        >
          + Tambah MataKuliah
        </Link>
      </div>
      
      <Outlet />
    </div>
  );
}