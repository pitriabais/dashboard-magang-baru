import React from 'react';
import CardIcon from '../assets/card_icon.svg';
import DashboardIcon from './icons/DashboardIcon';
import TransactionsIcon from './icons/TransactionIcon';
import AccountsIcon from './icons/AccountsIcon';
import InvestmentsIcon from './icons/InvestmentsIcon';
import CreditCardsIcon from './icons/CreditCardsIcon';
import LoansIcon from './icons/LoansIcon';
import ServicesIcon from './icons/ServicesIcon';
import PrivilegesIcon from './icons/PrivilagesIcon';
import SettingIcon from './icons/SettingIcon';

function Sidebar({ isSidebarOpen, setIsSidebarOpen, activePage, setActivePage }) {
  const menuItems = [
    { name: 'Dashboard', icon: <DashboardIcon /> },
    { name: 'Transactions', icon: <TransactionsIcon />},
    { name: 'Accounts', icon: <AccountsIcon />},
    { name: 'Investments', icon: <InvestmentsIcon />},
    { name: 'Credit Cards', icon: <CreditCardsIcon />},
    { name: 'Loans', icon: <LoansIcon />},
    { name: 'Services', icon: <ServicesIcon />},
    { name: 'My Privileges', icon: <PrivilegesIcon />},
    { name: 'Setting', icon: <SettingIcon />},
  ];

  return (
    <>
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-[#E6EFF5] transform transition-transform duration-300 ease-in-out
        lg:relative lg:translate-x-0
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 text-2xl font-extrabold text-[#343C6A] flex items-center space-x-3">
          {/* Perbaikan: Mengganti kotak koin bawaan dengan gambar SVG kamu */}
          <img 
            src={CardIcon} 
            alt="BankDash Logo" 
            className="w-9 h-9 object-contain" 
          />
          <span className="text-[#343C6A] font-mont font-black tracking-tight text-[25px] leading-none tracking-normal">
            {activePage === 'Setting' ? 'Bankku.' : 'BankDash.'}
          </span>
        </div>
        
        <nav className="p-4 space-y-1">
          {menuItems.map((item, index) => {
            const isActive = activePage === item.name;
            return (
              <button
                key={index}
                onClick={() => {
                  setActivePage(item.name);
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center space-x-4 px-4 py-3 rounded-xl font-medium text-sm transition-all relative ${
                  isActive 
                    ? 'text-[#1A1FFF] font-bold bg-gray-50/50' 
                    : 'text-[#B1B7D6] hover:bg-gray-50 hover:text-[#343C6A]'
                }`}
              >
                {isActive && (
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#1A1FFF] rounded-r-md"></div>
                )}
                <div 
                  className={`
                    w-6 h-6 shrink-0 flex items-center justify-center transition-colors 
                    ${isActive 
                      ? 'text-[#1A1FFF]' 
                      : 'text-[#B1B7D6] opacity-60 hover:text-[#343C6A]' 
                    }
                  `}
                >
                  {/* PERBAIKAN: Langsung panggil {item.icon} TANPA menggunakan tag <img> */}
                  {item.icon}
                </div>
                <span className="font-inter text-[18px] font-medium leading-none tracking-normal">
                {item.name}
              </span>
              </button>
            );
          })}
        </nav>
      </div>

      {isSidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/30 lg:hidden" onClick={() => setIsSidebarOpen(false)}></div>
      )}
    </>
  );
}

export default Sidebar;