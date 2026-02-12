
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import InputCard from './components/InputCard';
import MultiSelect from './components/MultiSelect';
import ResultCard from './components/ResultCard';
import { 
  CampaignConfig, 
  NarrativeAngle, 
  TonePreference, 
  PainPoint, 
  OfferType, 
  CTAStyle, 
  CampaignOutput 
} from './types';
import { generateCampaign } from './geminiService';

const App: React.FC = () => {
  const [config, setConfig] = useState<CampaignConfig>({
    clientName: '',
    companyName: '',
    productOutcome: '',
    targetIndustry: '',
    primaryProblem: '',
    narrativeAngles: [],
    tone: TonePreference.SoftConversational,
    icpJobTitle: '',
    icpIndustry: '',
    painPoints: [],
    followUpCount: 2,
    offerType: OfferType.FreeAudit,
    ctaStyle: CTAStyle.SoftCuriosity,
    initialStrategicNotes: ''
  });

  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState<CampaignOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [teamNotes, setTeamNotes] = useState('');
  const [lastUsedNotes, setLastUsedNotes] = useState<string | null>(null);

  const handleGenerate = async (customInstruction?: string) => {
    if (!config.clientName || !config.productOutcome) {
      setError("Please fill in key details before generating.");
      return;
    }
    
    setLoading(true);
    setError(null);
    try {
      const result = await generateCampaign(config, customInstruction);
      setOutput(result);
      if (customInstruction) {
        setLastUsedNotes(customInstruction);
      } else {
        setLastUsedNotes(null);
      }
      window.scrollTo({ top: document.getElementById('results')?.offsetTop ?? 0, behavior: 'smooth' });
    } catch (err) {
      setError("Failed to generate campaign. Check your API key or parameters.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleToneAdjustment = (adjustment: string) => {
    handleGenerate(`Make the tone ${adjustment}.`);
  };

  const handleRefineWithNotes = () => {
    if (!teamNotes.trim()) return;
    handleGenerate(teamNotes);
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 pb-32">
      <Header />

      <div className="grid grid-cols-1 gap-4">
        {/* Section A: CLIENT DETAILS */}
        <InputCard title="SECTION A: CLIENT DETAILS">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs uppercase text-gray-500 font-bold">Client Name</label>
              <input 
                type="text" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#FFC947]"
                value={config.clientName}
                onChange={(e) => setConfig({...config, clientName: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase text-gray-500 font-bold">Company Name</label>
              <input 
                type="text" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#FFC947]"
                value={config.companyName}
                onChange={(e) => setConfig({...config, companyName: e.target.value})}
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs uppercase text-gray-500 font-bold">What do they sell? (Outcome focused)</label>
            <textarea 
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#FFC947] h-20"
              value={config.productOutcome}
              onChange={(e) => setConfig({...config, productOutcome: e.target.value})}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs uppercase text-gray-500 font-bold">Target Industry</label>
              <input 
                type="text" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#FFC947]"
                value={config.targetIndustry}
                onChange={(e) => setConfig({...config, targetIndustry: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase text-gray-500 font-bold">Primary Problem Solved</label>
              <input 
                type="text" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#FFC947]"
                value={config.primaryProblem}
                onChange={(e) => setConfig({...config, primaryProblem: e.target.value})}
              />
            </div>
          </div>
          
          <MultiSelect 
            label="Core Narrative Angle"
            options={Object.values(NarrativeAngle)}
            selected={config.narrativeAngles}
            onChange={(selected) => setConfig({...config, narrativeAngles: selected as NarrativeAngle[]})}
          />

          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-400 uppercase tracking-widest">Tone Preference</label>
            <div className="flex flex-wrap gap-2">
              {Object.values(TonePreference).map(t => (
                <button
                  key={t}
                  onClick={() => setConfig({...config, tone: t as TonePreference})}
                  className={`px-4 py-2 rounded-lg text-sm transition-all border ${
                    config.tone === t
                      ? 'bg-[#FFC947] text-black border-[#FFC947]'
                      : 'bg-transparent text-white border-white/10 hover:border-white/30'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </InputCard>

        {/* Section B: ICP DETAILS */}
        <InputCard title="SECTION B: ICP DETAILS">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs uppercase text-gray-500 font-bold">ICP Job Titles</label>
              <input 
                type="text" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#FFC947]"
                value={config.icpJobTitle}
                onChange={(e) => setConfig({...config, icpJobTitle: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase text-gray-500 font-bold">ICP Industry</label>
              <input 
                type="text" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#FFC947]"
                value={config.icpIndustry}
                onChange={(e) => setConfig({...config, icpIndustry: e.target.value})}
              />
            </div>
          </div>
          <MultiSelect 
            label="Primary Pain Points"
            options={Object.values(PainPoint)}
            selected={config.painPoints}
            onChange={(selected) => setConfig({...config, painPoints: selected})}
            allowCustom
          />
        </InputCard>

        {/* Section C: CAMPAIGN STRUCTURE */}
        <InputCard title="SECTION C: CAMPAIGN STRUCTURE">
          <div className="space-y-6">
            <div className="space-y-3">
              <label className="text-xs uppercase text-gray-500 font-bold">Number of Follow Ups: {config.followUpCount}</label>
              <input 
                type="range" 
                min="1" max="3" step="1"
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#FFC947]"
                value={config.followUpCount}
                onChange={(e) => setConfig({...config, followUpCount: parseInt(e.target.value)})}
              />
              <div className="flex justify-between text-[10px] text-gray-600 font-bold px-1 uppercase tracking-tighter">
                <span>1 Step</span>
                <span>2 Steps</span>
                <span>3 Steps</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="space-y-3">
                <label className="text-xs uppercase text-gray-500 font-bold">Free Offer Type</label>
                <div className="flex flex-wrap gap-2">
                  {Object.values(OfferType).map(o => (
                    <button
                      key={o}
                      onClick={() => setConfig({...config, offerType: o as OfferType})}
                      className={`px-3 py-2 rounded-lg text-xs transition-all border ${
                        config.offerType === o
                          ? 'bg-[#FFC947] text-black border-[#FFC947]'
                          : 'bg-transparent text-white border-white/10'
                      }`}
                    >
                      {o}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs uppercase text-gray-500 font-bold">CTA Style</label>
                <div className="flex flex-wrap gap-2">
                  {Object.values(CTAStyle).map(s => (
                    <button
                      key={s}
                      onClick={() => setConfig({...config, ctaStyle: s as CTAStyle})}
                      className={`px-3 py-2 rounded-lg text-xs transition-all border ${
                        config.ctaStyle === s
                          ? 'bg-[#FFC947] text-black border-[#FFC947]'
                          : 'bg-transparent text-white border-white/10'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {config.offerType === OfferType.FreeTool && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-white/[0.02] rounded-xl border border-white/5 animate-fade-in">
                <div className="space-y-2">
                  <label className="text-xs uppercase text-gray-500 font-bold">Tool Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#FFC947]"
                    onChange={(e) => setConfig({...config, toolDetails: { name: e.target.value, description: config.toolDetails?.description || '' }})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase text-gray-500 font-bold">One-line description</label>
                  <input 
                    type="text" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#FFC947]"
                    onChange={(e) => setConfig({...config, toolDetails: { name: config.toolDetails?.name || '', description: e.target.value }})}
                  />
                </div>
              </div>
            )}
          </div>
        </InputCard>

        {/* Section: STRATEGIC OVERRIDE */}
        <InputCard title="INITIAL STRATEGIC NOTES (OPTIONAL)">
          <div className="space-y-4">
             <div className="space-y-2">
                <label className="text-xs uppercase text-gray-500 font-bold">Custom Strategic Directions (Optional)</label>
                <textarea 
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#FFC947] h-32 text-gray-300"
                  placeholder="Example: Avoid mentioning audits. Keep it very sharp. No rhetorical questions. Focus on positioning not growth. Avoid sounding warm."
                  value={config.initialStrategicNotes}
                  onChange={(e) => setConfig({...config, initialStrategicNotes: e.target.value})}
                />
                <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mt-2 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#FFC947] rounded-full"></span>
                  Note: The word ‘help’ is automatically restricted across all outputs.
                </p>
             </div>
          </div>
        </InputCard>
      </div>

      <div className="mt-12 flex justify-center">
        <button
          onClick={() => handleGenerate()}
          disabled={loading}
          className={`px-12 py-5 rounded-2xl text-lg font-bold transition-all shadow-2xl ${
            loading ? 'bg-gray-800 text-gray-400 cursor-not-allowed' : 'bg-[#FFC947] text-black hover:scale-105 active:scale-95'
          }`}
        >
          {loading ? 'CALIBRATING CAMPAIGN...' : 'GENERATE CAMPAIGN'}
        </button>
      </div>

      {error && (
        <div className="mt-8 p-4 bg-red-900/20 border border-red-500/30 text-red-400 rounded-xl text-center">
          {error}
        </div>
      )}

      {/* Results Section */}
      {output && (
        <div id="results" className="mt-20 space-y-8 animate-fade-in">
          <div className="bg-[#111111] rounded-2xl p-8 border-l-4 border-[#FFC947]">
            <h2 className="text-xl font-bold text-[#FFC947] mb-3 flex items-center gap-2">
              🧠 Campaign Strategy Summary
            </h2>
            <p className="text-gray-300 italic leading-relaxed text-lg">
              "{output.strategySummary}"
            </p>
            {output.appliedConstraintsSummary && (
              <div className="mt-4 pt-4 border-t border-white/5">
                <span className="text-[10px] uppercase tracking-widest text-[#FFC947] font-bold">Constraints Applied:</span>
                <p className="text-gray-400 text-xs mt-1">{output.appliedConstraintsSummary}</p>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between mb-4">
             <h2 className="text-2xl font-bold tracking-tight">Messaging Sequences</h2>
             <div className="flex gap-2">
                <button onClick={() => handleToneAdjustment('Strategic')} className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-xs rounded-full transition-all">Make Strategic</button>
                <button onClick={() => handleToneAdjustment('Insight-led')} className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-xs rounded-full transition-all">Insight-led</button>
                <button onClick={() => handleToneAdjustment('Curious')} className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-xs rounded-full transition-all">Make Curious</button>
             </div>
          </div>

          {lastUsedNotes && (
             <div className="bg-[#FFC947]/10 border border-[#FFC947]/20 rounded-xl p-4 mb-6">
                <p className="text-[#FFC947] text-sm font-bold">✨ Campaign Regenerated Based on Team Notes</p>
             </div>
          )}

          <ResultCard 
            block={output.connectionNote} 
            onRegenerate={() => handleGenerate("Regenerate only the connection note.")}
            isConnectionNote 
          />

          {output.followUps.map((fu, idx) => (
            <div key={idx} className="relative">
              <div className="absolute -top-4 left-8 px-3 py-1 bg-[#111111] border border-white/10 rounded-full text-[10px] font-bold text-gray-500 uppercase tracking-widest z-10">
                {fu.subtitle || `Step ${idx + 2}`}
              </div>
              <ResultCard 
                block={fu} 
                onRegenerate={() => handleGenerate(`Regenerate only follow up ${idx + 1}.`)}
              />
            </div>
          ))}

          {/* Team Revision Notes Section */}
          <div className="mt-16 bg-[#111111] rounded-2xl p-8 border border-white/10 shadow-2xl">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              📝 Refine With Team Notes
            </h3>
            <div className="space-y-4">
              <textarea 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#FFC947] h-32 text-gray-300"
                placeholder="Example: Avoid mentioning audits. Make it less direct. No rhetorical questions. Shorter sentences. Avoid talking about inbound."
                value={teamNotes}
                onChange={(e) => setTeamNotes(e.target.value)}
              />
              <div className="flex justify-end">
                <button
                  onClick={handleRefineWithNotes}
                  disabled={loading || !teamNotes.trim()}
                  className={`px-8 py-4 rounded-xl font-bold transition-all ${
                    loading || !teamNotes.trim() ? 'bg-gray-800 text-gray-500 cursor-not-allowed' : 'bg-[#FFC947] text-black hover:scale-105 active:scale-95 shadow-lg'
                  }`}
                >
                  {loading ? 'REFINING CAMPAIGN...' : 'REGENERATE WITH NOTES'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {loading && !output && (
        <div className="mt-20 flex flex-col items-center justify-center space-y-4">
          <div className="w-12 h-12 border-4 border-[#FFC947] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-500 font-medium animate-pulse uppercase tracking-widest text-sm">
            Mapping psychological levers...
          </p>
        </div>
      )}
    </div>
  );
};

export default App;
