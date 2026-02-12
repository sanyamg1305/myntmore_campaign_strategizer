
import React from 'react';
import logo from '../logo.png';

const Header: React.FC = () => {
  return (
    <div className="mb-12 border-l-4 border-[#FFC947] pl-6 py-2 flex flex-col items-start gap-6">
      <img src={logo} alt="Myntmore Logo" className="h-16 w-auto object-contain" />
      <div>
        <h1 className="text-4xl font-bold tracking-tight mb-2">Myntmore Campaign Strategizer</h1>
        <p className="text-gray-400 text-lg">Strategic LinkedIn Lead Messaging Engine</p>
        <div className="h-1 w-24 bg-[#FFC947] mt-4 rounded-full"></div>
      </div>
    </div>
  );
};

export default Header;
