
import React from 'react';

interface InputCardProps {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

const InputCard: React.FC<InputCardProps> = ({ title, icon, children }) => {
  return (
    <div className="bg-[#111111] rounded-2xl p-8 border border-white/5 shadow-2xl mb-8">
      <div className="flex items-center gap-3 mb-6">
        {icon && <span className="text-[#FFC947]">{icon}</span>}
        <h2 className="text-xl font-bold tracking-wide uppercase text-gray-200">{title}</h2>
      </div>
      <div className="space-y-6">
        {children}
      </div>
    </div>
  );
};

export default InputCard;
