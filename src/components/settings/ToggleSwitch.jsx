import React from 'react';

function ToggleSwitch({ id, label, checked, onChange }) {
  return (
    <div className="flex items-center space-x-4 py-1 select-none">
      {/* INPUT CHECKBOX ASLI YANG DISEMBUNYIKAN */}
      <label htmlFor={id} className="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          id={id}
          checked={checked}
          onChange={(e) => onChange(id, e.target.checked)}
          className="sr-only peer"
        />
        
        {/* WADAH UTAMA TOGGLE (Sesuai Width: 56px, Height: 31px) */}
        {/* h-[31px] w-[56px] mengejar ukuran rect asli di Figma */}
        <div className="w-[56px] h-[31px] bg-[#BDC3C7] rounded-full transition-all duration-300 relative
          peer-focus:outline-none 
          
          /* BULATAN PUTIH TENGAH (Diameter 27px, dengan drop shadow tipis shadow-sm) */
          /* top-[2px] dan start-[2px] dipasang agar posisi bulatan pas di tengah-tengah wadah */
          after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-[27px] after:w-[27px] after:transition-all after:shadow-sm
          
          /* KONDISI AKTIF (TRUE) */
          peer-checked:bg-[#16DBCC] /* Berubah warna hijau toska khas Bankku */
          peer-checked:after:translate-x-[25px] /* Geser sejauh 25px agar mentok di kanan dengan presisi */
        " />
      </label>
      
      {/* TEKS DESKRIPSI DI SEBELAH KANAN */}
      <span className="text-[#232323] font-inter font-normal leading-none text-[13px] md:text-[13px] lg:text-[16px]">
        {label}
      </span>
    </div>
  );
}

export default ToggleSwitch;