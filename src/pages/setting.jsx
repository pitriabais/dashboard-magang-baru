import React, { useState } from 'react';
import EditProfileTab from '../components/settings/EditProfileTab';
import PreferencesTab from '../components/settings/PreferencesTab';
import SecurityTab from '../components/settings/SecurityTab';

function Setting() {
  const [activeTab, setActiveTab] = useState('edit-profile');

  const tabs = [
    { id: 'edit-profile', label: 'Edit Profile' },
    { id: 'preferences', label: 'Preferences' },
    { id: 'security', label: 'Security' },
  ];

  return (
    <div className="w-full bg-[#F5F7FA] min-h-screen lg:pt-0 lg:pl-0 lg:p-0 p-4 animate-fadeIn">
      
      {/* KUNCI PERBAIKAN 1 (MENGHILANGKAN SCROLL INTERNAL):
        - Mengubah lg:h-[717px] (tinggi statis) menjadi lg:min-h-[717px] atau h-auto agar wadah memanjang ke bawah mengikuti konten secara alami.
        - Menghapus 'overflow-y-auto' agar tidak memicu scrollbar ganda di dalam kotak putih ini.
      */}
      <div className="w-full max-w-[1110px] bg-white rounded-[25px] p-6 md:p-10 border border-[#E6EFF5] flex flex-col justify-start h-auto">
        
        {/* CONTAINER UTAMA HEADER TAB */}
        {/* KUNCI PERBAIKAN 2 (MENGHILANGKAN BUTTON PANAH ATAS-BAWAH):
          - Pastikan tidak ada class 'overflow-y-hidden' atau kombinasi flex-shrink yang merusak layout tombol.
          - Ditambahkan utilitas khusus 'scrollbar-none' untuk memastikan tidak ada spinner bawaan browser.
        */}
        <div className="flex space-x-8 border-b border-[#F4F5F7] mb-7 overflow-x-auto scrollbar-none items-center">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                type="button" /* Memastikan browser tahu ini murni tombol navigasi, bukan bertipe input numerik */
                className={`inline-flex flex-col items-center font-inter font-medium leading-none text-[13px] md:text-[12px] lg:text-[16px] transition-all duration-200 outline-none whitespace-nowrap pb-0 appearance-none
                  ${isActive ? 'text-[#1814F3]' : 'text-[#718EBF] hover:text-[#1814F3]'}`}
              >
                {/* 1. Teks Menu Tab */}
                <span className="px-1">{tab.label}</span>

                {/* 2. Garis Indikator Statis Figma */}
                <div 
                  className={`w-[114px] h-[3px] rounded-t-[3px] mt-[12px] -mb-[1.5px] transition-all duration-200
                    ${isActive ? 'bg-[#1814F3]' : 'bg-transparent'}`} 
                />
              </button>
            );
          })}
        </div>

        {/* Konten Tab Dinamis */}
        {/* h-auto memastikan form EditProfileTab tidak dipaksa mengecil */}
        <div className="w-full flex flex-col items-start justify-start pt-2 h-auto">
          {activeTab === 'edit-profile' && <EditProfileTab />}
          
          {activeTab === 'preferences' && (
            <div className="w-full items-start justify-start flex flex-col">
              <PreferencesTab />
            </div>
          )}
          
          {activeTab === 'security' && (
            <div className="w-full items-start justify-start flex flex-col">
                <SecurityTab />
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default Setting;