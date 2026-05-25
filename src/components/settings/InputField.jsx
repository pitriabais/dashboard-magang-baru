// src/components/ui/InputField.jsx
import React from 'react';

function InputField({ label, name, type = 'text', value, onChange, options = [] }) {
  const isDropdown = options && options.length > 0;

  return (
    <div className="flex flex-col space-y-2 w-full">
      {/* Label Atas */}
      <label className="text-sm md:text-base font-normal text-[#343C6A]">
        {label}
      </label>

      {isDropdown ? (
        /* ================= KONDISI DROPDOWN ================= */
        <div className="relative w-full">
          <select
            name={name}
            value={value}
            onChange={onChange}
            // appearance-none: Menghapus panah bawaan browser agar bisa kita atur sendiri posisinya
            // pr-10: Memberikan ruang di kanan agar teks tidak menabrak ikon panah
            className="w-full h-[50px] pl-4 pr-10 rounded-[15px] border border-[#DFEAF2] text-[#718EBF] font-normal text-sm md:text-base focus:outline-none focus:border-[#1814F3] bg-white cursor-pointer transition-all appearance-none"
          >
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>

          {/* IKON PANAH KUSTOM (Diatur pas di tengah vertikal menggunakan top-1/2 dan -translate-y-1/2) */}
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center text-[#718EBF]">
            <svg 
              width="12" 
              height="8" 
              viewBox="0 0 12 8" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
              className="w-3 h-3 md:w-[14px] md:h-[9px]" // Ukuran ikon bisa kamu sesuaikan di sini
            >
              <path 
                d="M1 1.5L6 6.5L11 1.5" 
                stroke="#718EBF" 
                strokeWidth="1.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      ) : (
        /* ================= KONDISI INPUT BIASA ================= */
        <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className="w-full text-[#718EBF] font-inter font-normal leading-none text-[12px] md:text-[12px] lg:text-[15px] p-3 border border-[#E6EFF5] rounded-[15px] outline-none" 
        />
      )}
    </div>
  );
}

export default InputField;