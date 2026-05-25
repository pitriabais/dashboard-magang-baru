import React from 'react';
import ServiceTopCard from '../components/cards/ServiceTopCard';
import ServiceListItem from '../components/cards/ServiceListItem';
import LifeInsuranceIcon from '../components/icons/LifeInsuranceIcon';
import ShoppingIcon from '../components/icons/ShoppingIcon';
import SafetyIcon from '../components/icons/SafetyIcon';
import BusinessLoansIcon from '../components/icons/BusinessLoansIcon';
import CheckingAccountsIcon from '../components/icons/CheckingAccountsIcon';
import SavingsAccountsIcon from '../components/icons/SavingsAccountsIcon';
import DebitCardIcon from '../components/icons/DebitCardIcon';

function Services() {
  const topCardsData = [
    { title: 'Life Insurance', desc: 'Unlimited protection', bgColor: 'bg-[#E7EDFF]', icon: <LifeInsuranceIcon /> },
    { title: 'Shopping', desc: 'Buy. Think. Grow.', bgColor: 'bg-[#FFF5D9]', icon: <ShoppingIcon /> },
    { title: 'Safety', desc: 'We are your allies', bgColor: 'bg-[#DCFAF8]', icon: <SafetyIcon /> },
  ];

  const servicesListData = [
    { id: 1, title: 'Business loans', desc: 'It is a long established', icon: <BusinessLoansIcon />, color: 'bg-[#FFE0EB]' },
    { id: 2, title: 'Checking accounts', desc: 'It is a long established', icon: <CheckingAccountsIcon />, color: 'bg-[#FFF5D9]' },
    { id: 3, title: 'Savings accounts', desc: 'It is a long established', icon: <SavingsAccountsIcon />, color: 'bg-[#FFE0EB]' },
    { id: 4, title: 'Debit and credit cards', desc: 'It is a long established', icon: <DebitCardIcon />, color: 'bg-[#E7EDFF]' },
    { id: 5, title: 'Life Insurance', desc: 'It is a long established', icon: <SafetyIcon />, color: 'bg-[#DCFAF8]' },
    { id: 6, title: 'Business loans', desc: 'It is a long established', icon: <BusinessLoansIcon />, color: 'bg-[#FFE0EB]' },
  ];

  return (
    <div className="w-full space-y-8 animate-fadeIn">
      
      {/* ================= TOP CARDS SECTION (Mendukung Scroll Horizontal HP) ================= */}
      <div className="flex md:grid md:grid-cols-3 gap-10 md:gap-7 overflow-x-auto md:overflow-x-visible w-full pb-5 md:pb-0 snap-x snap-mandatory scrollbar-hide">
  {topCardsData.map((card, idx) => (
    /* PERUBAHAN DISINI:
      - Menambahkan sedikit padding kanan-kiri internal jika diperlukan, 
        namun w-[280px] dengan gap-5 di atas sudah otomatis membuat jarak horizontal antar kartu menjadi renggang dan rapi saat di-scroll.
    */
    <div key={idx} className="w-[280px] md:w-full shrink-0 snap-center">
      <ServiceTopCard 
        title={card.title}
        desc={card.desc}
        bgColor={card.bgColor}
        iconColor={card.iconColor}
        icon={card.icon}
      />
    </div>
  ))}
</div>

      {/* ================= BANK SERVICES LIST SECTION ================= */}
      <div className="pt-2">
        <h3 className="text-lg font-semibold text-[#343C6A] mb-4">Bank Services List</h3>
        
        <div className="flex flex-col space-y-3">
          {servicesListData.map((item) => (
            <ServiceListItem 
              key={item.id}
              title={item.title}
              desc={item.desc}
              icon={item.icon}
              color={item.color}
              disabled={item.disabled}
            />
          ))}
        </div>
      </div>

    </div>
  );
}

export default Services;