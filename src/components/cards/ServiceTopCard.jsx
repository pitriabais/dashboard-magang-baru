function ServiceTopCard({ title, desc, bgColor, iconColor, icon }) {
  return (
    /* PERBAIKAN LEBAR KARTU:
       - w-[300px] & shrink-0: Di mobile, ukuran dikunci agar pas dan nyaman saat di-slide.
       - md:w-full: Di tablet & desktop, kartu otomatis melebar mengikuti kolom grid induknya.
       - h-[120px]: Tingginya dikunci stabil di 120px sesuai ukuran Figma.
    */
    <div className="w-[300px] md:w-full h-[120px] bg-white px-7 py-5 rounded-[25px] flex items-center space-x-5 border border-[#E6EFF5] shrink-0 md:shrink snap-center">
      
      {/* Box Icon Bulat / Kotak Tumpul */}
      <div className={`w-[70px] h-[70px] rounded-full flex items-center justify-center text-2xl ${bgColor} ${iconColor} shrink-0`}>
        {icon}
      </div>
      
      {/* Detail Teks Informasi */}
      <div className="flex flex-col justify-center">
        <h4 className="text-[#232323] font-inter font-semibold leading-none text-[16px] md:text-[16px] lg:text-[20px]">
          {title}
        </h4>
        <p className="text-[#718EBF] font-inter font-normal leading-none text-[12px] md:text-[12px] lg:text-[16px] mt-2">
          {desc}
        </p>
      </div>

    </div>
  );
}

export default ServiceTopCard;