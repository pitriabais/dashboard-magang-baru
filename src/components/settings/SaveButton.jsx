// src/components/ui/SaveButton.jsx
import React from 'react';

function SaveButton({ onClick, type = 'submit' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className="bg-[#1814F3] text-white font-inter font-medium leading-none text-[15px] md:text-[15px] lg:text-[18px] px-8 py-3.5 md:px-12 md:py-4 rounded-[10px] md:rounded-[15px] hover:bg-[#120ec4] transition-all duration-200 active:scale-95 shadow-sm w-full md:w-auto"
    >
      Save
    </button>
  );
}

export default SaveButton;