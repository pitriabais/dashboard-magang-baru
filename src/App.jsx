import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import CreditCards from './pages/CreditCards';
import Services from './pages/services';
import Setting from './pages/setting';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  // State utama pemantau halaman aktif, bawaannya mengarah ke 'Credit Cards'
  const [activePage, setActivePage] = useState('Credit Cards');

  // Fungsi pengkondisian halaman mana yang mau dirender
  const renderPage = () => {
    switch (activePage) {
      case 'Credit Cards':
        return <CreditCards />;
      case 'Services':
        return <Services />;
      case 'Setting':
        return <Setting />;
      default:
        return <div className="text-[#343C6A] p-6">Halaman {activePage} Sedang Dalam Pengembangan.</div>;
    }
  };

  return (
    <div className="flex h-screen bg-[#F5F7FA] overflow-hidden">
      
      {/* Panggil Sidebar global dengan melempar props state */}
      <Sidebar 
        isSidebarOpen={isSidebarOpen} 
        setIsSidebarOpen={setIsSidebarOpen} 
        activePage={activePage} 
        setActivePage={setActivePage} 
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* Panggil Topbar global */}
        <Topbar setIsSidebarOpen={setIsSidebarOpen} activePage={activePage} />

        {/* Konten Utama Dinamis Berubah Sesuai Menu Yang Diklik */}
        <main className="flex-1 overflow-x-hidden overflow-y-auto pt-8 md:pt-8 px-6 md:px-10 pb-6 md:pb-10">
          {renderPage()}
        </main>

      </div>
    </div>
  );
}

export default App;