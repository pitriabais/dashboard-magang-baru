import React, { useState } from 'react';
import InputField from './InputField'; 
import ToggleSwitch from './ToggleSwitch';   
import SaveButton from './SaveButton';       

function PreferencesTab() {
  const [formData, setFormData] = useState({
    currency: 'USD',
    timeZone: '(GMT-12:00) International Date Line West', 
    digitalCurrencyNotify: true,
    merchantOrderNotify: false,
    recommendationNotify: true,
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleToggleChange = (id, checked) => {
    setFormData((prev) => ({ ...prev, [id]: checked }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Preferences Saved:', formData);
  };
  const labelClass = "text-[#232323] font-inter font-normal leading-none text-[13px] md:text-[13px] lg:text-[16px] mb-2.5 block";
  const toggleTextClass = "text-[#718EBF] font-inter font-normal leading-none text-[12px] md:text-[12px] lg:text-[16px]";

  const normalFields = [
    { label: <span className={labelClass}>Currency</span>, name: 'currency', type: 'text' },
    { label: <span className={labelClass}>Time Zone</span>, name: 'timeZone', type: 'text' },
  ];

    const toggleFields = [
    { id: 'digitalCurrencyNotify', label: 'I send or receive digital currency' },
    { id: 'merchantOrderNotify', label: 'I receive merchant order' },
    { id: 'recommendationNotify', label: 'There are recommendation for my account' },
    ];

  return (
    /* KUNCI UTAMA: 
       - Hapus h-full / justify-between.
       - Gunakan flex flex-col items-start w-full agar dia merapat ke kiri atas.
       - pt-2 atau pt-4 memberikan margin atas yang identik dengan posisi 'Your Name' di halaman edit profile.
    */
    <form onSubmit={handleSubmit} className="w-full flex flex-col items-start justify-start pt-2 space-y-7 animate-fadeIn">
      
      {/* ================= AREA FIELD INPUT (CURRENCY & TIME ZONE) ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5 w-full">
        {normalFields.map((field) => (
          <InputField
            key={field.name}
            label={field.label}
            name={field.name}
            type={field.type}
            value={formData[field.name]}
            onChange={handleInputChange}
          />
        ))}
      </div>

      {/* ================= AREA NOTIFICATION TOGGLE ================= */}
      <div className="flex flex-col space-y-4 pt-2 w-full items-start">
        <h3 className="text-base md:text-lg font-medium text-[#333B69]">
          Notification
        </h3>
        
        <div className="flex flex-col space-y-3 w-full">
          {toggleFields.map((switchItem) => (
            <ToggleSwitch
              key={switchItem.id}
              id={switchItem.id}
              label={switchItem.label}
              checked={formData[switchItem.id]}
              onChange={handleToggleChange}
            />
          ))}
        </div>
      </div>

      {/* ================= TOMBOL SAVE ================= */}
      {/* Menggunakan pt-4 untuk memberi jarak dorong ke tombol secara natural tanpa menarik konten atas ke bawah */}
      <div className="flex justify-center md:justify-end pt-6 w-full">
        <SaveButton type="submit" />
      </div>

    </form>
  );
}

export default PreferencesTab;