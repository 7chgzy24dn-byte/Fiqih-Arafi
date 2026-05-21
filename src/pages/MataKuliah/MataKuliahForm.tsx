import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { createMataKuliah, updateMataKuliah, getMataKuliahById } from '../../services/Api';

export default function MataKuliahForm() {
  const navigate = useNavigate();
  const { id } = useParams(); 
  const isEditMode = Boolean(id);

  const [formData, setFormData] = useState({
    kode: '',
    nama: '',
    sks: 0,
    semester: '',
    jurusan: ''
  });

 
  const [errorSks, setErrorSks] = useState<string | null>(null);

  useEffect(() => {
    if (isEditMode && id) {
      getMataKuliahById(id).then((res) => {
        setFormData(res.data);
      }).catch(err => console.log('Gagal ambil data:', err));
    }
  }, [id, isEditMode]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'sks' ? Number(value) : value
    }));
    if (name === 'sks') setErrorSks(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

if (formData.sks < 1) {
    setErrorSks('SKS tidak boleh 0!');
    return;
  }
    try {
      if (isEditMode && id) {
        await updateMataKuliah(id, formData);
        alert('Data sukses di-update!');
      } else {
        await createMataKuliah(formData);
        alert('Matkul baru berhasil ditambah!');
      }
      navigate('/matakuliah'); 
    } catch (error: any) {
      const errorResponse = error.response?.data?.message;
      if (Array.isArray(errorResponse)) {
        const sksErrorMsg = errorResponse.find((msg: string) => msg.includes('SKS') || msg.includes('negatif'));
        if (sksErrorMsg) {
          setErrorSks(sksErrorMsg);
        } else {
          alert('Input data nya belum lengkap!');
        }
      }
    }
  };

  return (
    <div className="max-w-xl bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        {isEditMode ? 'Edit Mata Kuliah' : 'Tambah Mata Kuliah Baru'}
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Kode Matkul</label>
          <input type="text" name="kode" value={formData.kode} onChange={handleChange} required 
                 className="mt-1 w-full p-2 border rounded-md focus:ring-orange-500 focus:border-orange-500" />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700">Nama Matkul</label>
          <input type="text" name="nama" value={formData.nama} onChange={handleChange} required 
                 className="mt-1 w-full p-2 border rounded-md focus:ring-orange-500 focus:border-orange-500" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Jumlah SKS</label>
          <input type="number" name="sks" value={formData.sks} onChange={handleChange} required 
                 className={`mt-1 w-full p-2 border rounded-md focus:ring-orange-500 focus:border-orange-500 ${errorSks ? 'border-red-500' : ''}`} />
          {errorSks && <p className="text-red-500 text-sm mt-1 font-medium">⚠️ {errorSks}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Semester (contoh: Genap 2025)</label>
          <input type="text" name="semester" value={formData.semester} onChange={handleChange} required 
                 className="mt-1 w-full p-2 border rounded-md focus:ring-orange-500 focus:border-orange-500" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Jurusan</label>
          <input type="text" name="jurusan" value={formData.jurusan} onChange={handleChange} required 
                 className="mt-1 w-full p-2 border rounded-md focus:ring-orange-500 focus:border-orange-500" />
        </div>

        <div className="flex space-x-3 pt-4">
          <button type="submit" className="bg-orange-500 text-white px-4 py-2 rounded-md hover:bg-orange-600 transition-colors">
            {isEditMode ? 'Simpan Perubahan' : 'Simpan Data'}
          </button>
          <button type="button" onClick={() => navigate('/matakuliah')} className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300 transition-colors">
            Batal
          </button>
        </div>
      </form>
    </div>
  );
}