
import React from 'react';
import { MessageBlock } from '../types';

interface ResultCardProps {
  block: MessageBlock;
  onRegenerate?: () => void;
  isConnectionNote?: boolean;
}

const ResultCard: React.FC<ResultCardProps> = ({ block, onRegenerate, isConnectionNote }) => {
  const [activeTab, setActiveTab] = React.useState(0);
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(block.versions[activeTab].content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const charCount = block.versions[activeTab].content.length;

  return (
    <div className="bg-[#111111] rounded-2xl border border-white/5 overflow-hidden mb-8 shadow-xl">
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/5 bg-white/[0.02]">
        <h3 className="font-bold text-[#FFC947] flex items-center gap-2">
          {isConnectionNote ? '🔗' : '💬'} {block.title}
        </h3>
        <div className="flex gap-2">
          {block.versions.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`w-8 h-8 rounded-full text-xs font-bold transition-all ${
                activeTab === idx ? 'bg-[#FFC947] text-black' : 'bg-white/5 text-gray-500 hover:text-white'
              }`}
            >
              V{idx + 1}
            </button>
          ))}
        </div>
      </div>
      <div className="p-8">
        <div className="relative group">
          <p className="text-gray-100 whitespace-pre-wrap leading-relaxed text-lg min-h-[100px]">
            {block.versions[activeTab].content}
          </p>
          <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
            <div className="text-xs text-gray-500 uppercase tracking-widest font-mono">
              {charCount} characters
              {isConnectionNote && charCount > 300 && (
                <span className="text-red-500 ml-2">⚠️ Over 300 char limit</span>
              )}
              {!isConnectionNote && charCount < 450 && (
                <span className="text-orange-500 ml-2">⚠️ Under 450 char minimum</span>
              )}
            </div>
            <div className="flex gap-4">
               {onRegenerate && (
                <button 
                  onClick={onRegenerate}
                  className="text-gray-500 hover:text-white text-xs uppercase font-bold transition-colors"
                >
                  Regenerate Section
                </button>
              )}
              <button
                onClick={handleCopy}
                className="bg-white/5 hover:bg-white/10 text-white px-4 py-2 rounded-lg text-xs font-bold transition-all"
              >
                {copied ? 'COPIED!' : 'COPY MESSAGE'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;
