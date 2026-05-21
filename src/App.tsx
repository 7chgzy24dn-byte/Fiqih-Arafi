import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import Dashboard from './pages/Dashboard';

// Import Mahasiswa
import MahasiswaLayout from '@/pages/Mahasiswa/index';
import MahasiswaList from '@/pages/Mahasiswa/MahasiswaList';
import MahasiswaForm from '@/pages/Mahasiswa/MahasiswaForm';

// Import MataKuliah
import MataKuliahLayout from '@/pages/MataKuliah/index'; 
import MataKuliahList from '@/pages/MataKuliah/MataKuliahList';
import MataKuliahForm from '@/pages/MataKuliah/MataKuliahForm';

// 👇 1. IMPORT HALAMAN DOSEN (FITUR UTS) DI SINI BRO
import DosenPage from './pages/Dosen/index';

function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          
          {/* Route Mahasiswa */}
          <Route path="/mahasiswa" element={<MahasiswaLayout />}>
             <Route index element={<MahasiswaList />} />
             <Route path="new" element={<MahasiswaForm />} />
          </Route>

          {/* Route MataKuliah */}
          <Route path="/matakuliah" element={<MataKuliahLayout />}>
              <Route index element={<MataKuliahList />} />
              <Route path="new" element={<MataKuliahForm />} />
              <Route path="edit/:id" element={<MataKuliahForm />} />
          </Route>

          {/* 👇 2. TAMBAHIN ROUTE DOSEN BIAR MENU SIDEBAR NYA BISA DIKLIK */}
          <Route path="/dosen" element={<DosenPage />} />

        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;