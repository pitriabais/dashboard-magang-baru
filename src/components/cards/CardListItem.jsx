import React from 'react';
// Import komponen icon milik Anda sendiri
import CreditCardsIcon from '../icons/CreditCardsIcon'; 
import ViewDetailsButton from './ViewDetailsButton';
import ViewDetailsMobileButton from './ViewDetailsMobileButton'; // IMPORT TOMBOL YANG SUDAH KITA PERBAIKI

function CardListItem({ type, bank, num, name, color }) {
  // Memisahkan kelas warna background dan warna teks/icon dari props warna
  const [bgColor, textColor] = color.split(' ');

  return (
    /* STRUKTUR UTAMA TETAP SAMA (RESPONSIVE LAYOUT):
      - Mobile: Menggunakan 'flex' justify-between agar rapi & rapat ke samping.
      - Tablet/Laptop (md:): Berubah menjadi 'grid grid-cols-5' agar sejajar horizontal dengan presisi.
    */
    <div className="flex md:grid md:grid-cols-5 items-center justify-between w-full p-4 sm:p-5 bg-white rounded-[20px] border border-[#E6EFF5] transition-all hover:shadow-sm gap-2">
      
      {/* SISI KIRI / KOLOM 1: ICON CARD MINI & CARD TYPE */}
      <div className="flex items-center space-x-3 sm:space-x-4">
        {/* Bulatan background pembungkus icon */}
        <div className={`w-[45px] h-[45px] rounded-[15px] flex items-center justify-center shrink-0 ${bgColor}`}>
          {/* Ukuran icon diset kecil (w-5 h-5) agar pas di dalam bulatan */}
          <div className={`w-5 h-5 ${textColor}`}>
            <CreditCardsIcon />
          </div>
        </div>
        <div>
          {/* LABEL CARD TYPE */}
          <span className="block text-[#232323] font-inter font-medium text-[14px] md:text-[12px] lg:text-[16px] tracking-wider">
            Card Type
          </span>
          {/* ISI CARD TYPE */}
          <p className="text-[#718EBF] font-inter font-normal text-[12px] md:text-[12px] lg:text-[15px] mt-0.5">
            {type}
          </p>
        </div>
      </div>

      {/* KOLOM 2: BANK */}
      <div className="pl-1 sm:pl-2">
        {/* LABEL BANK */}
        <span className="block text-[#232323] font-inter font-medium text-[14px] md:text-[12px] lg:text-[16px] tracking-wider">
          Bank
        </span>
        {/* ISI BANK */}
        <p className="text-[#718EBF] font-inter font-normal text-[12px] md:text-[12px] lg:text-[15px] mt-0.5">
          {bank}
        </p>
      </div>

      {/* KOLOM 3: CARD NUMBER (Sembunyi di Mobile, Muncul di Tablet ke atas) */}
      <div className="hidden md:block">
        {/* LABEL CARD NUMBER */}
        <span className="block text-[#232323] font-inter font-medium text-[14px] md:text-[12px] lg:text-[16px] tracking-wider">
          Card Number
        </span>
        {/* ISI CARD NUMBER */}
        <p className="text-[#718EBF] font-inter font-normal text-[12px] md:text-[12px] lg:text-[15px] mt-0.5">
          *** ** {num}
        </p>
      </div>

      {/* KOLOM 4: NAMAIN CARD (Sembunyi di Mobile, Muncul di Tablet ke atas) */}
      <div className="hidden md:block">
        {/* LABEL NAMAIN CARD */}
        <span className="block text-[#232323] font-inter font-medium text-[14px] md:text-[12px] lg:text-[16px] tracking-wider">
          Namain Card
        </span>
        {/* ISI NAMAIN CARD */}
        <p className="text-[#718EBF] font-inter font-normal text-[12px] md:text-[12px] lg:text-[15px] mt-0.5">
          {name}
        </p>
      </div>

      {/* 🛠️ PERBAIKAN SISI KANAN / KOLOM 5: VIEW DETAILS
          Mengkunci ukuran text-[14px] secara absolut tanpa breakpoint (md/lg) 
          agar ukuran teks tombol di laptop & tablet mengadopsi ukuran mobile yang kamu inginkan. */}
      <div className="text-right flex justify-end shrink-0 pl-1 font-inter font-medium text-[14px]">
        <ViewDetailsMobileButton onClick={() => alert(`Detail untuk kartu ${bank}`)} />
      </div>

    </div>
  );
}

export default CardListItem;
// // Import komponen icon milik Anda sendiri
// import CreditCardsIcon from '../icons/CreditCardsIcon'; 

// function CardListItem({ type, bank, num, name, color }) {
//   // Memisahkan kelas warna background dan warna teks/icon dari props warna
//   const [bgColor, textColor] = color.split(' ');

//   return (
//     /* PERUBAHAN DI SINI:
//       - Ditambahkan border border-[#E6EFF5] agar terlihat bentuk card-nya per baris
//       - Ditambahkan p-5 (padding naik dari py-2) untuk membuat card tampak lebih besar dan tinggi
//       - Ditambahkan rounded-[20px] agar sudut lengkungan card lebih elegan dan pas dengan ukurannya
//     */
//     <div className="grid grid-cols-5 items-center w-full p-5 bg-white rounded-[20px] border border-[#E6EFF5] transition-all hover:shadow-sm">
      
//       {/* KOLOM 1: ICON CARD MINI & CARD TYPE */}
//       <div className="flex items-center space-x-4">
//         {/* Bulatan background pembungkus icon */}
//         <div className={`w-[45px] h-[45px] rounded-[15px] flex items-center justify-center shrink-0 ${bgColor}`}>
//           {/* Ukuran icon diset kecil (w-5 h-5) agar pas di dalam bulatan */}
//           <div className={`w-5 h-5 ${textColor}`}>
//             <CreditCardsIcon />
//           </div>
//         </div>
//         <div>
//           <span className="block text-[10px] sm:text-xs text-[#718EBF] uppercase font-light tracking-wider">Card Type</span>
//           <p className="text-xs sm:text-sm font-medium text-[#343C6A] mt-0.5">{type}</p>
//         </div>
//       </div>

//       {/* KOLOM 2: BANK */}
//       <div className="pl-2">
//         <span className="block text-[10px] sm:text-xs text-[#718EBF] uppercase font-light tracking-wider">Bank</span>
//         <p className="text-xs sm:text-sm font-medium text-[#343C6A] mt-0.5">{bank}</p>
//       </div>

//       {/* KOLOM 3: CARD NUMBER */}
//       <div>
//         <span className="block text-[10px] sm:text-xs text-[#718EBF] uppercase font-light tracking-wider">Card Number</span>
//         <p className="text-xs sm:text-sm font-medium text-[#343C6A] mt-0.5 tracking-wide">•••• •••• {num}</p>
//       </div>

//       {/* KOLOM 4: NAMAIN CARD */}
//       <div>
//         <span className="block text-[10px] sm:text-xs text-[#718EBF] uppercase font-light tracking-wider">Namain Card</span>
//         <p className="text-xs sm:text-sm font-medium text-[#343C6A] mt-0.5">{name}</p>
//       </div>

//       {/* KOLOM 5: VIEW DETAILS (Rata Kanan) */}
//       <div className="text-right">
//         <button className="text-xs sm:text-sm font-medium text-[#1814F3] hover:text-blue-800 transition-colors">
//           View Details
//         </button>
//       </div>

//     </div>
//   );
// }

// export default CardListItem;

