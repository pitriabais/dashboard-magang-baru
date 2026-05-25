import React, { useState } from 'react';
import InputField from './InputField'; 
import ToggleSwitch from './ToggleSwitch';   
import SaveButton from './SaveButton';

function SecurityTab() {
  const [securityData, setSecurityData] = useState({
    twoFactorAuth: true,
    currentPassword: '**********',
    newPassword: '**********',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setSecurityData((prev) => ({ ...prev, [name]: value }));
  };

  const handleToggleChange = (id, checked) => {
    setSecurityData((prev) => ({ ...prev, [id]: checked }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Security Data Saved:', securityData);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full flex flex-col items-start justify-start pt-2 space-y-7 animate-fadeIn">
      
      {/* ================= SECTION 1: TWO-FACTOR AUTHENTICATION ================= */}
      <div className="flex flex-col space-y-4 w-full items-start">
        {/* Menggunakan warna teks #333B69 sesuai standar desain dashboard kamu */}
        <h3 className="text-[#333B69] font-inter font-medium leading-none text-[14px] md:text-[14px] lg:text-[17px]">
        Two-Factor Authentication
        </h3>
        <div className="flex items-center space-x-3">
          <ToggleSwitch
            id="twoFactorAuth"
            checked={securityData.twoFactorAuth}
            onChange={handleToggleChange}
          />
          {/* Teks label deskripsi mengikuti gambar contoh figma kamu */}
          <p className="text-[#232323] font-inter font-normal leading-none text-[13px] md:text-[13px] lg:text-[16px] mt-2">
            Enable two-factor authentication
            </p>
        </div>
      </div>

      {/* ================= SECTION 2: CHANGE PASSWORD ================= */}
      {/* Jarak mt-2 memberikan ruang kosong pemisah natural tanpa garis komparasi abu-authored */}
      <div className="flex flex-col space-y-5 w-full items-start pt-2">
        <h3 className="text-[#333B69] font-inter font-medium leading-none text-[14px] md:text-[14px] lg:text-[17px]">
        Change Password
        </h3>
        
        {/* KUNCI VISUAL FIGMA: 
            Menggunakan flex-col dengan max-w-[500px] atau max-w-[550px] agar 
            kedua inputan otomatis tersusun vertikal satu kolom ke bawah dengan lebar pas */}
        <div className="flex flex-col space-y-5 w-full max-w-[510px]">
          <InputField
            label="Current Password"
            name="currentPassword"
            type="password"
            placeholder="**********"
            value={securityData.currentPassword}
            onChange={handleInputChange}
          />
          <InputField
            label="New Password"
            name="newPassword"
            type="password"
            placeholder="**********"
            value={securityData.newPassword}
            onChange={handleInputChange}
          />
        </div>
      </div>

      {/* ================= SECTION 3: SAVE BUTTON ================= */}
      {/* pt-5 memberikan ruang tekan tombol ke bawah yang seimbang */}
      <div className="flex justify-center md:justify-end pt-5 w-full">
        <SaveButton type="submit" />
      </div>

    </form>
  );
}

export default SecurityTab;