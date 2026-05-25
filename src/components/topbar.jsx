import React from 'react';
import SearchIcon from '../assets/search_icon.svg';
import SettingIcon from '../assets/setting_icon.svg';
import NotifIcon from '../assets/notif_icon.svg';
import Profil from '../assets/profil_icon.svg'; 


function Topbar({ setIsSidebarOpen, activePage }) {
  return (
    <header className="flex items-center justify-between px-6 md:px-10 py-5 bg-white border-b border-[#E6EFF5]">
      <div className="flex items-center space-x-4">
        <button className="text-[#343C6A] lg:hidden focus:outline-none" onClick={() => setIsSidebarOpen(true)}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" /></svg>
        </button>
        {/* Font Tulisan Credit Card */}
        <h1 className="absolute left-0 right-0 text-center md:static md:text-left text-[#343C6A] font-inter font-semibold text-[20px] md:text-[25px] lg:text-[28px] tracking-tight pointer-events-none md:pointer-events-auto">
        {activePage}
      </h1>
      </div>
      
      <div className="flex items-center space-x-5">
        <div className="relative hidden md:block">
        {/* Memanggil SVG via tag <img /> */}
        <span className="absolute inset-y-0 left-0 flex items-center pl-5 pointer-events-none">
            <img 
            src={SearchIcon} 
            alt="Search Icon" 
            className="w-[20px] h-[20px] object-contain" 
            />
        </span>
        
        <input 
        type="text" 
        placeholder="Search for something..." 
        className="bg-[#F5F7FA] font-interLocal font-normal text-[15px] pl-12 pr-4 py-3 rounded-full text-[#8BA3CB] placeholder-[#8F92A1] focus:outline-none w-64" 
        />
        </div>
        <button className="w-[50px] h-[50px] bg-[#F5F7FA] rounded-full hidden sm:flex items-center justify-center hover:bg-gray-100 transition-colors cursor-pointer">
        <img 
            src={SettingIcon} 
            alt="Setting" 
            className="w-[25px] h-[25px] object-contain" 
        />
        </button>
        <button className="w-[50px] h-[50px] bg-[#F5F7FA] rounded-full hidden sm:flex items-center justify-center hover:bg-gray-100 transition-colors cursor-pointer">
        <img 
            src={NotifIcon} 
            alt="Notification" 
            className="w-[25px] h-[25px] object-contain" 
        />
        </button>
        <div className="w-[60px] h-[60px] rounded-full overflow-hidden border border-gray-100 shadow-sm cursor-pointer shrink-0">
        <img 
            src={Profil} 
            alt="profil icon" 
            className="w-full h-full object-cover" 
        />
        </div>
      </div>
    </header>
  );
}

export default Topbar;