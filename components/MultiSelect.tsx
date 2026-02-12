import React from 'react';

interface MultiSelectProps {
  label: string;
  options: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
  allowCustom?: boolean;
}

const MultiSelect: React.FC<MultiSelectProps> = ({ label, options, selected, onChange, allowCustom }) => {
  const toggleOption = (option: string) => {
    if (selected.includes(option)) {
      onChange(selected.filter(o => o !== option));
    } else {
      onChange([...selected, option]);
    }
  };

  const [customValue, setCustomValue] = React.useState('');

  const handleCustomAdd = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && customValue.trim()) {
      if (!selected.includes(customValue.trim())) {
        onChange([...selected, customValue.trim()]);
      }
      setCustomValue('');
    }
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-400 uppercase tracking-widest">{label}</label>
      <div className="flex flex-wrap gap-3">
        {options.map(option => (
          <button
            key={option}
            onClick={() => toggleOption(option)}
            className={`px-4 py-2 rounded-lg text-sm transition-all border ${
              selected.includes(option)
                ? 'bg-[#FFC947] text-black border-[#FFC947]'
                : 'bg-transparent text-white border-white/10 hover:border-white/30'
            }`}
          >
            {option}
          </button>
        ))}
        {allowCustom && (
          <input
            type="text"
            className="bg-transparent border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-[#FFC947] w-32"
            value={customValue}
            onChange={(e) => setCustomValue(e.target.value)}
            onKeyDown={handleCustomAdd}
          />
        )}
      </div>
    </div>
  );
};

export default MultiSelect;