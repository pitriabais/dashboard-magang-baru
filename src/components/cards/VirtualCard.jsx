// import React from 'react';
// import { CardLogoIcon } from '../icons/CardLogoIcon'; // Pastikan path file Icons kamu sudah benar

// function VirtualCard({ balance, cardHolder, validThru, cardNumber, theme = 'gradient', chipImage }) {
//   // Deklarasi variabel untuk class pembungkus utama dan pembungkus bawah
//   let cardBgClass = '';
//   let bottomBgClass = '';
//   let borderColorClass = 'border-t border-white/10';
  
//   // ==========================================
//   // 🟢 1. DEKLARASI VARIABEL TEKS (TEMA GELAP)
//   // ==========================================
//   // Responsive Text sesuai ukuran kartu: [Mobile] -> md:[Tablet] -> lg:[Desktop]
//   let labelBalanceClass  = 'text-[#FFFFFF] font-lato font-normal text-[10px] md:text-[9px] lg:text-[12px] leading-none tracking-normal';
//   let valueBalanceClass  = 'text-[#FFFFFF] font-lato font-semibold text-[16px] md:text-[14px] lg:text-[20px] leading-none';
  
//   let labelHolderClass   = 'text-[#FFFFFF]/70 font-lato font-normal text-[9px] md:text-[8px] lg:text-[12px] leading-none tracking-normal';
//   let valueHolderClass   = 'text-[#FFFFFF] font-lato font-semibold text-[12px] md:text-[11px] lg:text-[15px] leading-none mt-1 lg:mt-2';
  
//   let labelThruClass     = 'text-[#FFFFFF]/70 font-lato font-normal text-[9px] md:text-[8px] lg:text-[12px] leading-none tracking-normal';
//   let valueThruClass     = 'text-[#FFFFFF] font-lato font-semibold text-[12px] md:text-[11px] lg:text-[15px] leading-none mt-1 lg:mt-2';
  
//   // Nomor kartu dikunci 'whitespace-nowrap' agar tidak enter, ukuran mengecil di tablet (md) agar muat di kartu 231px
//   let cardNumberClass    = 'text-[#FFFFFF] font-lato font-semibold text-[14px] md:text-[12px] lg:text-[22px] tracking-[1.5px] lg:tracking-[3px] leading-none whitespace-nowrap';

//   // ==========================================
//   // 🔵 LOGIKA PENERAPAN THEMA SESUAI FIGMA
//   // ==========================================
//   if (theme === 'gradient') {
//     cardBgClass = 'bg-[#2D60FF]'; 
//     bottomBgClass = 'bg-gradient-to-b from-white/15 to-transparent'; 
//   }
//   else if (theme === 'dark-blue') {
//     cardBgClass = 'bg-gradient-to-b from-[#1A1FFF] to-[#0A0D99]';
//     bottomBgClass = 'bg-gradient-to-b from-white/15 to-white/5 backdrop-blur-[1px]'; 
//     borderColorClass = 'border-t border-white/20'; 
//   } 
//   else if (theme === 'white') {
//     cardBgClass = 'bg-white border border-[#E6EFF5]';
//     bottomBgClass = 'bg-[#F9FBFD] border-t border-[#E6EFF5]';
//     borderColorClass = ''; 

//     // ==========================================
//     // ⚪ 2. TIMPA VARIABEL TEKS (KHUSUS TEMA PUTIH)
//     // ==========================================
//     labelBalanceClass  = 'text-[#718EBF] font-lato font-normal text-[10px] md:text-[9px] lg:text-[12px] leading-none tracking-normal';
//     valueBalanceClass  = 'text-[#343C6A] font-lato font-semibold text-[16px] md:text-[14px] lg:text-[20px] leading-none';
    
//     labelHolderClass   = 'text-[#718EBF] font-lato font-normal text-[9px] md:text-[8px] lg:text-[12px] leading-none tracking-normal';
//     valueHolderClass   = 'text-[#343C6A] font-lato font-semibold text-[12px] md:text-[11px] lg:text-[15px] leading-none mt-1 lg:mt-2';
    
//     labelThruClass     = 'text-[#718EBF] font-lato font-normal text-[9px] md:text-[8px] lg:text-[12px] leading-none tracking-normal';
//     valueThruClass     = 'text-[#343C6A] font-lato font-semibold text-[12px] md:text-[11px] lg:text-[15px] leading-none mt-1 lg:mt-2';
    
//     cardNumberClass    = 'text-[#343C6A] font-lato font-semibold text-[14px] md:text-[12px] lg:text-[22px] tracking-[1.5px] lg:tracking-[3px] leading-none whitespace-nowrap';
//   }

//   return (
//     /* 🛠️ UKURAN UTAMA SESUAI FIGMA:
//       - Mobile (Default) : w-[265px] h-[170px]
//       - Tablet (md)       : md:w-[231px] md:h-[170px]
//       - Desktop (lg)      : lg:w-[350px] lg:h-[225px]
//     */
//     <div className={`w-[265px] h-[170px] md:w-[231px] md:h-[170px] lg:w-[350px] lg:h-[225px] rounded-[25px] flex flex-col justify-between shrink-0 snap-center transition-all overflow-hidden ${theme !== 'white' ? 'shadow-lg shadow-blue-900/10' : ''} ${cardBgClass}`}>
      
//       {/* BAGIAN ATAS: Saldo, Chip, dan Informasi User */}
//       {/* Padding dalam mengecil di mobile/tablet (p-4) dan kembali normal di desktop (lg:p-6) */}
//       <div className="p-4 lg:p-6 pb-0 flex-1 flex flex-col justify-between">
//         {/* Row 1: Saldo & Chip */}
//         <div className="flex justify-between items-start">
//           <div>
//             <p className={labelBalanceClass}>Balance</p>
//             <p className={`mt-1 ${valueBalanceClass}`}>{balance}</p>
//           </div>
//           {/* Ukuran chip menyesuaikan skala kartu */}
//           <div className="w-6 h-6 lg:w-8 lg:h-8 flex justify-end shrink-0 items-center">
//             {chipImage && (
//               <img src={chipImage} alt="Card Chip" className="w-full h-full object-contain" />
//             )}
//           </div>
//         </div>
        
//         {/* Row 2: Card Holder & Valid Thru */}
//         {/* Jarak horizontal mengecil (space-x-4) di mobile/tablet agar tidak sempit */}
//         <div className="flex space-x-4 lg:space-x-12 mb-2 lg:mb-4">
//           <div>
//             <p className={labelHolderClass}>CARD HOLDER</p>
//             <p className={valueHolderClass}>{cardHolder}</p>
//           </div>
//           <div>
//             <p className={labelThruClass}>VALID THRU</p>
//             <p className={valueThruClass}>{validThru}</p>
//           </div>
//         </div>
//       </div>
      
//       {/* BAGIAN BAWAH: Nomor Kartu & Logo Lingkaran */}
//       {/* Padding menyesuaikan responsive (py-2.5 ke lg:py-4) */}
//       <div className={`px-4 lg:px-6 py-2.5 lg:py-4 flex justify-between items-center gap-2 ${borderColorClass} ${bottomBgClass}`}>
//         <span className={cardNumberClass}>{cardNumber}</span>
        
//         {/* Ikon lingkaran dikecilkan sedikit (scale-75) di mobile/tablet agar baris bawah tetap luas */}
//         <div className="shrink-0 flex items-center scale-75 lg:scale-100 origin-right">
//             <CardLogoIcon color={theme === 'white' ? '#718EBF' : 'white'} />
//         </div>
//       </div>

//     </div>
//   );
// }

// export default VirtualCard;

import React from 'react';
import { CardLogoIcon } from '../icons/CardLogoIcon'; 

function VirtualCard({ balance, cardHolder, validThru, cardNumber, theme = 'gradient', chipImage }) {
  let cardBgClass = '';
  let bottomBgClass = '';
  let borderColorClass = 'border-t border-white/10';
  
  // ==========================================
  // 🟢 PERBAIKAN: Hapus leading-none & sesuaikan ukuran teks agar presisi saat menciut
  // ==========================================
  let labelBalanceClass  = 'text-[#FFFFFF] font-lato font-normal text-[10px] md:text-[10px] lg:text-[12px] leading-tight tracking-normal';
  let valueBalanceClass  = 'text-[#FFFFFF] font-lato font-semibold text-[16px] md:text-[15px] lg:text-[20px] leading-snug';
  
  let labelHolderClass   = 'text-[#FFFFFF]/70 font-lato font-normal text-[9px] md:text-[8px] lg:text-[12px] leading-tight tracking-normal';
  let valueHolderClass   = 'text-[#FFFFFF] font-lato font-semibold text-[11px] md:text-[10px] lg:text-[15px] leading-tight mt-1';
  
  let labelThruClass     = 'text-[#FFFFFF]/70 font-lato font-normal text-[9px] md:text-[8px] lg:text-[12px] leading-tight tracking-normal';
  let valueThruClass     = 'text-[#FFFFFF] font-lato font-semibold text-[11px] md:text-[10px] lg:text-[15px] leading-tight mt-1';
  
  // 🛠️ Nomor kartu dilepas 'whitespace-nowrap'-nya di tablet agar jika layar terlalu kecil, nomornya tidak menabrak logo
  let cardNumberClass    = 'text-[#FFFFFF] font-lato font-semibold text-[14px] md:text-[12px] lg:text-[22px] tracking-[1.5px] md:tracking-[1px] lg:tracking-[3px] leading-none';

  if (theme === 'gradient') {
    cardBgClass = 'bg-[#2D60FF]'; 
    bottomBgClass = 'bg-gradient-to-b from-white/15 to-transparent'; 
  }
  else if (theme === 'dark-blue') {
    cardBgClass = 'bg-gradient-to-b from-[#1A1FFF] to-[#0A0D99]';
    bottomBgClass = 'bg-gradient-to-b from-white/15 to-white/5 backdrop-blur-[1px]'; 
    borderColorClass = 'border-t border-white/20'; 
  } 
  else if (theme === 'white') {
    cardBgClass = 'bg-white border border-[#E6EFF5]';
    bottomBgClass = 'bg-[#F9FBFD] border-t border-[#E6EFF5]';
    borderColorClass = ''; 

    labelBalanceClass  = 'text-[#718EBF] font-lato font-normal text-[10px] md:text-[10px] lg:text-[12px] leading-tight';
    valueBalanceClass  = 'text-[#343C6A] font-lato font-semibold text-[16px] md:text-[15px] lg:text-[20px] leading-snug';
    
    labelHolderClass   = 'text-[#718EBF] font-lato font-normal text-[9px] md:text-[8px] lg:text-[12px] leading-tight';
    valueHolderClass   = 'text-[#343C6A] font-lato font-semibold text-[11px] md:text-[10px] lg:text-[15px] leading-tight mt-1';
    
    labelThruClass     = 'text-[#718EBF] font-lato font-normal text-[9px] md:text-[8px] lg:text-[12px] leading-tight';
    valueThruClass     = 'text-[#343C6A] font-lato font-semibold text-[11px] md:text-[10px] lg:text-[15px] leading-tight mt-1';
    
    cardNumberClass    = 'text-[#343C6A] font-lato font-semibold text-[14px] md:text-[12px] lg:text-[22px] tracking-[1.5px] md:tracking-[1px] lg:tracking-[3px] leading-none';
  }

  return (
    /* 🛠️ PERBAIKAN PADDING & HEIGHT: 
       - h-[170px] dikunci di md agar tingginya pas dengan isi konten teks yang mengecil.
       - Menggunakan mr-4 khusus mobile agar saat di-scroll di HP jaraknya tetap terjaga.
    */
    <div className={`w-[280px] md:w-full h-[170px] lg:h-[225px] rounded-[25px] flex flex-col justify-between shrink-0 md:shrink snap-center transition-all overflow-hidden mr-4 md:mr-0 ${theme !== 'white' ? 'shadow-lg shadow-blue-900/10' : ''} ${cardBgClass}`}>
      
      {/* Padding p-4 di tablet (md) diperkecil sedikit agar teks tidak terhimpit ke bawah */}
      <div className="p-4 lg:p-6 pb-0 flex-1 flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div>
            <p className={labelBalanceClass}>Balance</p>
            <p className={`mt-1 ${valueBalanceClass}`}>{balance}</p>
          </div>
          <div className="w-6 h-6 lg:w-8 lg:h-8 flex justify-end shrink-0 items-center">
            {chipImage && (
              <img src={chipImage} alt="Card Chip" className="w-full h-full object-contain" />
            )}
          </div>
        </div>
        
        {/* Row 2: Card Holder & Valid Thru */}
        <div className="flex justify-between mb-2 lg:mb-4 pr-2">
          <div>
            <p className={labelHolderClass}>CARD HOLDER</p>
            <p className={valueHolderClass}>{cardHolder}</p>
          </div>
          <div className="text-right md:text-left">
            <p className={labelThruClass}>VALID THRU</p>
            <p className={valueThruClass}>{validThru}</p>
          </div>
        </div>
      </div>
      
      {/* BAGIAN BAWAH: Diperkecil padding-nya khusus di tablet (md:py-2) agar proporsional */}
      <div className={`px-4 lg:px-6 py-3 md:py-2 lg:py-5 flex justify-between items-center gap-1.5 ${borderColorClass} ${bottomBgClass}`}>
        <span className={cardNumberClass}>{cardNumber}</span>
        
        {/* Skala logo dikecilkan sedikit di tablet (md:scale-75) agar baris bawah tetap lega */}
        <div className="shrink-0 flex items-center scale-75 lg:scale-100 origin-right">
            <CardLogoIcon color={theme === 'white' ? '#718EBF' : 'white'} />
        </div>
      </div>

    </div>
  );
}

export default VirtualCard;