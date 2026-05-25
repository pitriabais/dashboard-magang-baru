import React from 'react';
import ViewDetailsButton from './ViewDetailsButton';

// Menambahkan properti 'disabled' di parameter komponen
function ServiceListItem({ title, desc, icon, color, disabled }) {
  return (
    <div className="w-full bg-white border border-[#E6EFF5] md:border-transparent rounded-[15px] md:rounded-[20px] p-4 flex items-center justify-between transition-all duration-200 hover:shadow-sm">
      
      {/* ... bagian kiri & tengah kode kamu tetap sama seperti sebelumnya ... */}
      <div className="flex items-center space-x-4 flex-1 md:flex-initial md:w-[260px]">
        <div className={`w-[45px] h-[45px] rounded-[12px] md:rounded-[15px] flex items-center justify-center shrink-0 ${color}`}>
          {icon}
        </div>
        {/* Sudah rata kiri secara default */}
        <div className="truncate flex flex-col justify-center text-left">
          <h4 className="text-[#232323] font-inter font-medium leading-none text-[14px] md:text-[13px] lg:text-[16px] truncate">
            {title}
          </h4>
          <p className="text-[#718EBF] font-inter font-normal leading-none text-[12px] md:text-[12px] lg:text-[16px] mt-2 truncate">
            {desc}
          </p>
        </div>
      </div>

      <div className="hidden md:flex flex-1 items-center justify-between px-12">
        {[1, 2, 3].map((_, index) => (
          <div key={index} className="text-left w-[110px] flex flex-col items-start justify-center">
            {/* Teks Lorem Ipsum */}
            <h5 className="text-[#232323] font-inter font-medium leading-none text-[13px] lg:text-[16px] truncate">
              Lorem Ipsum
            </h5>
            {/* Teks Many publishing */}
            <p className="text-[#718EBF] font-inter font-normal leading-none text-[12px] lg:text-[16px] mt-2 truncate">
              Many publishing
            </p>
          </div>
        ))}
      </div>

      {/* ================= BAGIAN KANAN ================= */}
      <div className="shrink-0 pl-2">
        {/* PERUBAHAN: Meneruskan properti disabled ke tombol */}
        <ViewDetailsButton 
          disabled={disabled} 
          onClick={() => console.log(`Klik detail: ${title}`)} 
        />
      </div>

    </div>
  );
}

export default ServiceListItem;