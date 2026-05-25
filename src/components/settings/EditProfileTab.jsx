import React, { useState } from 'react';
import InputField from './InputField'; // Memanggil komponen input terpadu
import ProfileSvg from '../../assets/profil_icon.svg';
import SaveButton from './SaveButton';
import EditAvatarButton from './EditAvatarButton';

function EditProfileTab() {
  const [formData, setFormData] = useState({
    yourName: 'Charlene Reed',
    userName: 'Charlene Reed',
    email: 'charlenereed@gmail.com',
    password: '***********',
    dateOfBirth: '25 January 1990',
    presentAddress: 'San Jose, California, USA',
    permanentAddress: 'San Jose, California, USA',
    city: 'San Jose',
    postalCode: '45962',
    country: 'USA',
  });
  const labelClass = "text-[#232323] font-inter font-normal leading-none text-[13px] md:text-[13px] lg:text-[16px] mb-2.5 block";

  const formSchema = [
    { label: 'Your Name', name: 'yourName', type: 'text' },
    { label: 'User Name', name: 'userName', type: 'text' },
    { label: 'Email', name: 'email', type: 'email' },
    { label: 'Password', name: 'password', type: 'password' },
    { 
      label: 'Date of Birth', 
      name: 'dateOfBirth', 
      type: 'text', 
      options: [{ value: '25 January 1990', label: '25 January 1990' }] 
    },
    { label: 'Present Address', name: 'presentAddress', type: 'text' },
    { label: 'Permanent Address', name: 'permanentAddress', type: 'text' },
    { label: 'City', name: 'city', type: 'text' },
    { label: 'Postal Code', name: 'postalCode', type: 'text' },
    { label: 'Country', name: 'country', type: 'text' },
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Data Profil Disimpan:', formData);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col lg:flex-row items-center lg:items-start lg:space-x-12 w-full animate-fadeIn">
      
      {/* ================= AREA FOTO PROFIL (KIRI) ================= */}
      <div className="relative mb-8 lg:mb-0 shrink-0">
        <div className="w-[132px] h-[130px] rounded-full overflow-hidden border border-gray-100 shadow-sm">
          <img 
            src={ProfileSvg} 
            alt="Profile Avatar" 
            className="w-full h-full object-cover"
          />
        </div>
        <EditAvatarButton onClick={() => console.log('Ubah Avatar')} />
      </div>

      {/* ================= AREA INPUT FORM (KANAN) ================= */}
      <div className="flex-1 w-full flex flex-col">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
          {formSchema.map((field) => (
            <InputField
              key={field.name}
              label={field.label}
              name={field.name}
              type={field.type}
              value={formData[field.name]}
              options={field.options}
              onChange={handleChange}
            />
          ))}
        </div>

        {/* TOMBOL SAVE */}
        <div className="flex justify-center md:justify-end mt-8 w-full">
          <SaveButton type="submit" /> 
        </div>

      </div>
    </form>
  );
}

export default EditProfileTab;