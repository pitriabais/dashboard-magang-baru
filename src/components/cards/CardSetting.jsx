import React from 'react';
import BlockCardIcon from '../icons/BlockCardIcon';
import ChangePinIcon from '../icons/ChangePinIcon';
import GooglePayIcon from '../icons/GooglePayIcon';
import appleIcon from '../../assets/apple.png';


function CardSetting() {
  const settings = [
    {
      title: 'Block Card',
      desc: 'Instantly block your card',
      iconBg: 'bg-[#FFF5D9]',
      textColor: 'text-[#FFBB38]',
      IconComponent: BlockCardIcon,
      isImage: false // Menggunakan komponen SVG
    },
    {
      title: 'Change Pin Code',
      desc: 'Choose another pin code',
      iconBg: 'bg-[#E7EDFF]',
      textColor: 'text-[#2D60FF]',
      IconComponent: ChangePinIcon,
      isImage: false
    },
    {
      title: 'Add to Google Pay',
      desc: 'Withdraw without any card',
      iconBg: 'bg-[#FFE0EB]',
      textColor: 'text-[#FF82AC]',
      IconComponent: GooglePayIcon,
      isImage: false
    },
    {
      title: 'Add to Apple Pay',
      desc: 'Withdraw without any card',
      iconBg: 'bg-[#E1FAF4]',
      textColor: 'text-[#16DBCC]',
      imageSrc: appleIcon, // Langsung panggil dari folder public
      isImage: true // Tandai sebagai gambar
    },
    {
      title: 'Add to Apple Store',
      desc: 'Withdraw without any card',
      iconBg: 'bg-[#E1FAF4]',
      textColor: 'text-[#16DBCC]',
      imageSrc: appleIcon, // Langsung panggil dari folder public
      isImage: true
    },
  ];

  return (
    <div className="flex-1 bg-white p-6 rounded-[25px] border border-[#E6EFF5] flex flex-col justify-between space-y-4 min-h-[340px]">
      {settings.map((item, index) => {
        return (
          <div key={index} className="flex items-center space-x-4 w-full">
            
            {/* Box Background Ikon */}
            <div className={`w-[55px] h-[55px] rounded-[18px] flex items-center justify-center shrink-0 ${item.iconBg}`}>
              
              {/* Box Ukuran Kontainer Konten */}
              <div className={`w-[26px] h-[26px] flex items-center justify-center ${item.textColor}`}>
                {item.isImage ? (
                  /* Jika berupa gambar, tampilkan tag <img> */
                  <img 
                    src={item.imageSrc} 
                    alt={item.title} 
                    className="w-full h-full object-contain"
                  />
                ) : (
                  /* Jika berupa komponen, render komponennya */
                  item.IconComponent && <item.IconComponent />
                )}
              </div>

            </div>

            {/* Konten Teks */}
            <div className="flex-1">
              <h4 className="text-[#232323] font-inter font-medium leading-none text-[14px] md:text-[12px] lg:text-[16px]">
                {item.title}
              </h4>
              <p className="text-[#718EBF] font-inter font-normal leading-none text-[11px] md:text-[11px] lg:text-[15px] mt-2">
                {item.desc}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default CardSetting;