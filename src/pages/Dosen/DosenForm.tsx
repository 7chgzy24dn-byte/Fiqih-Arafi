import React, { useState } from 'react';
import { createDosen } from '../../services/Api';
import type { DosenType } from '../../services/Api';

interface DosenFormProps {
  onSuccess: () => void;
}

export default function DosenForm({ onSuccess }: DosenFormProps) {
  const [formData, setFormData] = useState<DosenType>({
    nidn: '',
    namaDosen: '',
    email: '',          
    noHp: '',           
    programStudi: '',  
    mataKuliah: '',
    kelas: '',
    gedung: '',
    lantai: 1,
    hari: '',
    tanggal: '',
    jam: '',
    metode: 'Offline',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createDosen(formData);
      alert('Jadwal Dosen Berhasil Ditambahkan!');
      onSuccess();
      // Reset form
      setFormData({
        nidn: '', namaDosen: '', email: '', noHp: '', programStudi: '',
        mataKuliah: '', kelas: '', gedung: '', lantai: 1, 
        hari: '', tanggal: '', jam: '', metode: 'Offline'
      });
    } catch (error) {
      console.error(error);
      alert('Gagal menambah data');
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200 mb-6">
      <h3 className="text-lg font-semibold text-indigo-900 mb-4 flex items-center gap-2">
        ➕ Tambah Jadwal Dosen
      </h3>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* DATA DOSEN */}
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">NIDN</label>
          <input type="text" value={formData.nidn} onChange={e => setFormData({...formData, nidn: e.target.value})} className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-indigo-500" required />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Nama Dosen</label>
          <input type="text" value={formData.namaDosen} onChange={e => setFormData({...formData, namaDosen: e.target.value})} className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-indigo-500" required />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Email</label>
          <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-indigo-500" required />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">No HP</label>
          <input type="text" value={formData.noHp} onChange={e => setFormData({...formData, noHp: e.target.value})} className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-indigo-500" required />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Program Studi</label>
          <input type="text" value={formData.programStudi} onChange={e => setFormData({...formData, programStudi: e.target.value})} className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-indigo-500" required />
        </div>

        {/* DATA JADWAL */}
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Mata Kuliah</label>
          <input type="text" value={formData.mataKuliah} onChange={e => setFormData({...formData, mataKuliah: e.target.value})} className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-indigo-500" required />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Kelas</label>
          <input type="text" value={formData.kelas} onChange={e => setFormData({...formData, kelas: e.target.value})} className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-indigo-500" required />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Gedung</label>
          <input type="text" value={formData.gedung} onChange={e => setFormData({...formData, gedung: e.target.value})} className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-indigo-500" required />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Lantai</label>
          <input type="number" value={formData.lantai} onChange={e => setFormData({...formData, lantai: Number(e.target.value)})} className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-indigo-500" required />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Hari</label>
          <input type="text" value={formData.hari} onChange={e => setFormData({...formData, hari: e.target.value})} className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-indigo-500" required />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Tanggal</label>
          <input type="date" value={formData.tanggal} onChange={e => setFormData({...formData, tanggal: e.target.value})} className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-indigo-500" required />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Waktu / Jam</label>
          <input type="time" value={formData.jam} onChange={e => setFormData({...formData, jam: e.target.value})} className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-indigo-500" required />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-600 mb-1">Metode</label>
          <select value={formData.metode} onChange={e => setFormData({...formData, metode: e.target.value as 'Online' | 'Offline'})} className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-indigo-500 bg-white">
            <option value="Offline">🏢 Offline</option>
            <option value="Online">🌐 Online</option>
          </select>
        </div>
        <div className="md:col-span-2 lg:col-span-3 flex justify-end mt-2">
          <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-2 rounded text-sm transition-all shadow-sm">
            Simpan Jadwal
          </button>
        </div>
      </form>
    </div>
  );
}