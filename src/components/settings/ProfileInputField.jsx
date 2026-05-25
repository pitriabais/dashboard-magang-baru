import React from 'react';

function ProfileInputField({ label, type = 'text', name, value, onChange, isDropdown }) {
  return (
    <div className="relative w-full">
      {/* Label Kustom */}
      <label className="block text-sm font-medium text-[#343C6A] mb-2.5">
        {label}
      </label>
      
      {/* Container Input */}
      <div className="relative">
        <input 
          type={type} 
          name={name}
          value={value} 
          onChange={onChange}
          className={`w-full border border-[#DFEAF2] rounded-[15px] px-5 py-3.5 text-sm text-[#718EBF] focus:outline-none focus:border-[#1814F3] focus:text-[#343C6A] transition-all ${
            isDropdown ? 'pr-12' : ''
          }`}
        />

        {/* Jika komponen diset sebagai dropdown (seperti Date of Birth), munculkan panah SVG */}
        {isDropdown && (
          <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-[#718EBF]">
            <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 1L7 7L13 1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProfileInputField;