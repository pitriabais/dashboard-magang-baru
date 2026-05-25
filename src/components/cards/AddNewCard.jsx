import React from 'react';

function AddNewCard() {
  return (
    <div className="flex-1 bg-white p-6 rounded-[25px] border border-[#E6EFF5] flex flex-col justify-between min-h-[340px]">
      {/* Teks Penjelasan Atas */}
      <p className="text-[#718EBF] font-inter font-normal text-[12px] leading-[22px] md:text-[12px] md:leading-[22px] lg:text-[16px] lg:leading-[28px] mb-4">
        Credit Card generally means a plastic card issued by Scheduled Commercial Banks assigned to a Cardholder, with a credit limit, that can be used to purchase goods and services on credit or obtain cash advances.
      </p>

      {/* Form Input Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1 mb-5">
        {/* Input 1 */}
        <div className="flex flex-col space-y-2">
          <label className="text-[#232323] font-inter font-normal text-[13px] md:text-[12px] lg:text-[16px] leading-none">
            Card Type
          </label>
          <input 
            type="text" 
            placeholder="Classic" 
            className="w-full px-4 py-3 border border-[#E6EFF5] rounded-[15px] outline-none focus:border-[#1814F3] transition-colors font-inter font-normal text-[#718EBF] placeholder-[#718EBF] text-[12px] md:text-[12px] lg:text-[15px]"
          />
        </div>

        {/* Input 2 */}
        <div className="flex flex-col space-y-2">
          <label className="text-[#232323] font-inter font-normal text-[13px] md:text-[12px] lg:text-[16px] leading-none">
            Name On Card
          </label>
          <input 
            type="text" 
            placeholder="My Cards" 
            className="w-full px-4 py-3 border border-[#E6EFF5] rounded-[15px] outline-none focus:border-[#1814F3] transition-colors font-inter font-normal text-[#718EBF] placeholder-[#718EBF] text-[12px] md:text-[12px] lg:text-[15px]"
          />
        </div>

        {/* Input 3 */}
        <div className="flex flex-col space-y-2">
          <label className="text-[#232323] font-inter font-normal text-[13px] md:text-[12px] lg:text-[16px] leading-none">
            Card Number
          </label>
          <input 
            type="text" 
            placeholder="**** **** **** ****" 
            className="w-full px-4 py-3 border border-[#E6EFF5] rounded-[15px] outline-none focus:border-[#1814F3] transition-colors font-inter font-normal text-[#718EBF] placeholder-[#718EBF] text-[12px] md:text-[12px] lg:text-[15px]"
          />
        </div>

        {/* Input 4 */}
        <div className="flex flex-col space-y-2">
          <label className="text-[#232323] font-inter font-normal text-[13px] md:text-[12px] lg:text-[16px] leading-none">
            Expiration Date
          </label>
          <div className="relative">
            <input 
              type="text" 
              placeholder="25 January 2025" 
              className="w-full px-4 py-3 border border-[#E6EFF5] rounded-[15px] outline-none focus:border-[#1814F3] transition-colors bg-white font-inter font-normal text-[#718EBF] placeholder-[#718EBF] text-[12px] md:text-[12px] lg:text-[15px]"
            />
          </div>
        </div>
      </div>

      {/* Tombol Aksi */}
      <button className="w-full sm:w-[160px] bg-[#1814F3] hover:bg-blue-800 text-white font-inter font-medium leading-none py-4 rounded-[15px] transition-all shadow-sm text-[15px] md:text-[15px] lg:text-[18px]">
        Add Card
        </button>
    </div>
  );
}

export default AddNewCard;