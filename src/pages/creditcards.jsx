import React from 'react';
import VirtualCard from '../components/cards/VirtualCard';
import ExpenseStatistics from '../components/cards/ExpenseStatistics';
import CardListItem from '../components/cards/CardListItem';
import AddNewCard from '../components/cards/AddNewCard';
import CardSetting from '../components/cards/CardSetting';


// 1. Import file SVG chip Anda dari folder assets
import chipPutih from '../assets/chip_putih.svg';
import chipAbuAbu from '../assets/chip_abu-abu.svg'; // Pastikan file ini sudah ada di folder assets

function CreditCards() {
  // 2. Masukkan variabel import tadi ke properti 'chip' masing-masing kartu
  const myCardsData = [
    { balance: "$5,756", holder: "Eddy Cusuma", expiry: "12/22", number: "3778 **** **** 1234", theme: "gradient", chip: chipPutih }, // Card 1 pakai chip putih
    { balance: "$5,756", holder: "Eddy Cusuma", expiry: "12/22", number: "3778 **** **** 1234", theme: "dark-blue", chip: chipPutih }, // Card 2 pakai chip putih
    { balance: "$2,450", holder: "Eddy Cusuma", expiry: "08/28", number: "4532 **** **** 9876", theme: "white", chip: chipAbuAbu }, // Card 3 pakai chip abu-abu
  ];

  const cardListData = [
    { type: 'Secondary', bank: 'DBL Bank', num: '5600', name: 'William', color: 'bg-[#E7EDFF] text-[#2D60FF]' },
    { type: 'Secondary', bank: 'BRC Bank', num: '4300', name: 'Michel', color: 'bg-[#FFE0EB] text-[#FF82AC]' },
    { type: 'Secondary', bank: 'Secondary', num: '7560', name: 'Edward', color: 'bg-[#FFF5D9] text-[#FFBB38]' },
  ];

  return (
    <div className="animate-fadeIn w-full">
      {/* ================= MY CARDS SECTION ================= */}
      {/* 🛠️ PERBAIKAN DI SINI:
          - Menggunakan `-mt-3` untuk menarik "My Card" sedikit lebih dekat ke Topbar hanya saat di layar kecil.
          - Menggunakan `lg:mt-0` dan `lg:pt-2` agar posisi di desktop layar lebar tetap aman, pas, dan presisi.
      */}
      <div className="w-full -mt-3 lg:mt-0 lg:pt-2 mb-6 lg:mb-8"> 
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-[#333B69] font-inter font-semibold text-[16px] md:text-[18px] lg:text-[22px] tracking-tight">
            My Card
          </h2>
        </div>
        
        {/* 🟢 Tatanan komponen kartu tetap menggunakan scroll horizontal bawaan kamu */}
        <div className="flex md:grid md:grid-cols-3 gap-5 md:gap-6 overflow-x-auto md:overflow-x-visible pb-4 md:pb-0 snap-x snap-mandatory scrollbar-hide w-full">
          {/* Loop otomatis mengalirkan data chip ke komponen anak */}
          {myCardsData.map((card, idx) => (
            <VirtualCard 
              key={idx}
              balance={card.balance}
              cardHolder={card.holder}
              validThru={card.expiry}
              cardNumber={card.number}
              theme={card.theme}
              chipImage={card.chip} // Mengirim gambar chip spesifik ke VirtualCard
            />
          ))}
        </div>
      </div>

      {/* ================= MIDDLE GRID SECTION ================= */}
      {/* 🛠️ PERBAIKAN UTAMA:
          - Mengubah 'items-start' menjadi 'lg:items-stretch' (hanya di layar laptop/desktop).
          - Ini memaksa kolom Statistik dan kolom Card List memiliki tinggi dasar yang SAMA PERSIS secara otomatis.
      */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:items-stretch mb-8">
        
        {/* Kolom Kiri: Statistik */}
        <div className="lg:col-span-1 flex flex-col h-full">
          <h3 className="text-[#333B69] font-inter font-semibold text-[16px] md:text-[18px] lg:text-[22px] tracking-tight mb-4">
            Card Expense Statistics
          </h3>
          {/* 🛠️ PERBAIKAN: Ditambahkan pembungkus 'flex-1' agar komponen chart di dalamnya mau ditarik memanjang ke bawah memenuhi tinggi penuh kotak */}
          <div className="flex-1 flex flex-col h-full">
            <ExpenseStatistics />
          </div>
        </div>

        {/* Kolom Kanan: Card List */}
        <div className="lg:col-span-2 flex flex-col w-full">
          <h3 className="text-[#333B69] font-inter font-semibold text-[16px] md:text-[18px] lg:text-[22px] tracking-tight mb-4">
            Card List
          </h3>
          
          <div className="flex flex-col space-y-3 w-full">
            {cardListData.map((card, idx) => (
              <CardListItem 
                key={idx}
                type={card.type}
                bank={card.bank}
                num={card.num}
                name={card.name}
                color={card.color}
              />
            ))}
          </div>
        </div>

      </div>
      {/* ================= BARIS BAWAH ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Kolom Kiri: Add New Card (Lebar 2 Bagian agar ketikan form-nya lega) */}
        <div className="lg:col-span-2 flex flex-col w-full">
          <h3 className="text-[#333B69] font-inter font-semibold text-[16px] md:text-[18px] lg:text-[22px] tracking-tight mb-4">
            Add New Card
          </h3>
          <AddNewCard />
        </div>

        {/* Kolom Kanan: Card Setting (Lebar 1 Bagian) */}
        <div className="flex flex-col">
          <h3 className="text-[#333B69] font-inter font-semibold text-[16px] md:text-[18px] lg:text-[22px] tracking-tight mb-4">
            Card Setting
          </h3>
          <CardSetting />
        </div>
      </div>
    </div>
  );
}

export default CreditCards;