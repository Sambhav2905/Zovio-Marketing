import React, { useState, useMemo } from 'react';
import { Section } from './ui/Section';
import { CalculatorState } from '../types';
import { RefreshCw, Building, Users, Activity } from 'lucide-react';
import { CountUp } from './ui/CountUp';
import { TiltCard } from './ui/TiltCard';

interface RevenueCalculatorProps {
  onOpenContact: () => void;
}

type CalculationMode = 'AGENCY' | 'CLIENTS';

export const RevenueCalculator: React.FC<RevenueCalculatorProps> = ({ onOpenContact }) => {
  const [mode, setMode] = useState<CalculationMode>('AGENCY');
  
  const [state, setState] = useState<CalculatorState>({
    agencyLeads: 50,
    activeClients: 10,
    clientRetainer: 2500,
    dealValue: 5000,
  });

  const calculationResult = useMemo(() => {
    if (mode === 'AGENCY') {
      const monthlyRecovered = state.agencyLeads * 0.05 * state.dealValue;
      return {
        val: Math.floor(monthlyRecovered * 12),
        label: "ANNUAL REVENUE RECOVERED"
      };
    } else {
      const monthlySaved = state.activeClients * 0.20 * state.clientRetainer;
      return {
        val: Math.floor(monthlySaved * 12),
        label: "ANNUAL CHURN PREVENTED"
      };
    }
  }, [state, mode]);

  const handleSliderChange = (key: keyof CalculatorState, value: string) => {
    setState(prev => ({ ...prev, [key]: Number(value) }));
  };

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="bg-slate-950 py-24 relative overflow-hidden">
        {/* Animated Background Line */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent"></div>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Controls Panel */}
          <div className="lg:col-span-7 space-y-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                 <Activity className="text-emerald-500 animate-pulse" />
                 <span className="text-emerald-500 font-mono text-sm tracking-widest">ROI_CALCULATOR_V2.0</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Calculate ROI
              </h2>
              
              {/* Sci-Fi Toggle */}
              <div className="inline-flex bg-slate-900 border border-slate-700 p-1 rounded mb-6 relative z-10 backdrop-blur-md">
                <button
                  onClick={() => setMode('AGENCY')}
                  className={`interactive flex items-center gap-2 px-6 py-3 rounded text-sm font-bold font-mono transition-all duration-300 ${
                    mode === 'AGENCY' 
                      ? 'bg-emerald-500 text-slate-950 shadow-[0_0_15px_rgba(16,185,129,0.4)]' 
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Building size={16} />
                  MY AGENCY
                </button>
                <button
                  onClick={() => setMode('CLIENTS')}
                  className={`interactive flex items-center gap-2 px-6 py-3 rounded text-sm font-bold font-mono transition-all duration-300 ${
                    mode === 'CLIENTS' 
                      ? 'bg-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.4)]' 
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Users size={16} />
                  MY CLIENTS
                </button>
              </div>

              <p className="text-slate-400 border-l-2 border-slate-700 pl-4 py-2">
                {mode === 'AGENCY' 
                  ? "Calculate revenue leakage from missed inbound leads."
                  : "Calculate revenue lost from preventable client churn."}
              </p>
            </div>

            <div className="space-y-10">
              {mode === 'AGENCY' ? (
                <>
                  {/* Agency Slider 1 */}
                  <div className="space-y-4 group">
                    <div className="flex justify-between items-center text-sm font-medium">
                      <span className="text-slate-200 font-mono">INBOUND_LEADS_MONTHLY</span>
                      <span className="text-emerald-400 font-mono text-xl">{state.agencyLeads}</span>
                    </div>
                    <div className="relative h-2 bg-slate-800 rounded-full">
                        <div className="absolute top-0 left-0 h-full bg-emerald-500 rounded-full" style={{width: `${(state.agencyLeads/1000)*100}%`}}></div>
                        <input 
                        type="range" 
                        min="10" 
                        max="1000" 
                        step="10"
                        value={state.agencyLeads} 
                        onChange={(e) => handleSliderChange('agencyLeads', e.target.value)}
                        className="interactive absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                         <div className="absolute top-0 left-0 w-4 h-4 bg-white rounded-full shadow-lg pointer-events-none transition-all group-hover:scale-125" style={{left: `calc(${(state.agencyLeads/1000)*100}% - 8px)`, top: '-4px'}}></div>
                    </div>
                  </div>

                  {/* Agency Slider 2 */}
                  <div className="space-y-4 group">
                    <div className="flex justify-between items-center text-sm font-medium">
                      <span className="text-slate-200 font-mono">AVG_DEAL_VALUE</span>
                      <span className="text-emerald-400 font-mono text-xl">{formatCurrency(state.dealValue)}</span>
                    </div>
                     <div className="relative h-2 bg-slate-800 rounded-full">
                        <div className="absolute top-0 left-0 h-full bg-emerald-500 rounded-full" style={{width: `${(state.dealValue/25000)*100}%`}}></div>
                        <input 
                        type="range" 
                        min="1000" 
                        max="25000" 
                        step="500"
                        value={state.dealValue} 
                        onChange={(e) => handleSliderChange('dealValue', e.target.value)}
                        className="interactive absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                         <div className="absolute top-0 left-0 w-4 h-4 bg-white rounded-full shadow-lg pointer-events-none transition-all group-hover:scale-125" style={{left: `calc(${(state.dealValue/25000)*100}% - 8px)`, top: '-4px'}}></div>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {/* Client Slider 1 */}
                  <div className="space-y-4 group">
                    <div className="flex justify-between items-center text-sm font-medium">
                      <span className="text-slate-200 font-mono">ACTIVE_CLIENTS</span>
                      <span className="text-blue-400 font-mono text-xl">{state.activeClients}</span>
                    </div>
                     <div className="relative h-2 bg-slate-800 rounded-full">
                        <div className="absolute top-0 left-0 h-full bg-blue-500 rounded-full" style={{width: `${(state.activeClients/100)*100}%`}}></div>
                        <input 
                        type="range" 
                        min="5" 
                        max="100" 
                        step="1"
                        value={state.activeClients} 
                        onChange={(e) => handleSliderChange('activeClients', e.target.value)}
                        className="interactive absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                         <div className="absolute top-0 left-0 w-4 h-4 bg-white rounded-full shadow-lg pointer-events-none transition-all group-hover:scale-125" style={{left: `calc(${(state.activeClients/100)*100}% - 8px)`, top: '-4px'}}></div>
                    </div>
                  </div>

                  {/* Client Slider 2 */}
                  <div className="space-y-4 group">
                    <div className="flex justify-between items-center text-sm font-medium">
                      <span className="text-slate-200 font-mono">MONTHLY_RETAINER</span>
                      <span className="text-blue-400 font-mono text-xl">{formatCurrency(state.clientRetainer)}</span>
                    </div>
                    <div className="relative h-2 bg-slate-800 rounded-full">
                        <div className="absolute top-0 left-0 h-full bg-blue-500 rounded-full" style={{width: `${(state.clientRetainer/10000)*100}%`}}></div>
                        <input 
                        type="range" 
                        min="500" 
                        max="10000" 
                        step="500"
                        value={state.clientRetainer} 
                        onChange={(e) => handleSliderChange('clientRetainer', e.target.value)}
                        className="interactive absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                         <div className="absolute top-0 left-0 w-4 h-4 bg-white rounded-full shadow-lg pointer-events-none transition-all group-hover:scale-125" style={{left: `calc(${(state.clientRetainer/10000)*100}% - 8px)`, top: '-4px'}}></div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Results Display - HUD Style */}
          <div className="lg:col-span-5 h-full">
            <TiltCard className="h-full">
                <div className={`h-full bg-slate-900/80 rounded-2xl border-2 ${mode === 'AGENCY' ? 'border-emerald-500/30' : 'border-blue-500/30'} p-8 lg:p-12 text-center flex flex-col justify-center relative backdrop-blur-xl`}>
                    
                    {/* Corner Markers */}
                    <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-slate-500 rounded-tl-lg m-2"></div>
                    <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-slate-500 rounded-tr-lg m-2"></div>
                    <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-slate-500 rounded-bl-lg m-2"></div>
                    <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-slate-500 rounded-br-lg m-2"></div>
                    
                    <div className="relative z-10">
                        <h3 className="text-slate-400 font-mono text-xs tracking-[0.2em] mb-8">
                        {calculationResult.label}
                        </h3>
                        
                        <div className={`text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold text-transparent bg-clip-text ${mode === 'AGENCY' ? 'bg-gradient-to-b from-white to-emerald-400' : 'bg-gradient-to-b from-white to-blue-400'} mb-6 font-mono tracking-tighter drop-shadow-[0_0_10px_rgba(255,255,255,0.2)] whitespace-nowrap`}>
                        <CountUp end={calculationResult.val} />
                        </div>
                        
                        <button 
                        onClick={onOpenContact}
                        className={`interactive mt-8 w-full ${mode === 'AGENCY' ? 'bg-emerald-500 hover:bg-emerald-400' : 'bg-blue-600 hover:bg-blue-500'} text-white font-bold py-4 rounded font-mono uppercase tracking-wider transition-all hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]`}
                        >
                        Initialize Scale
                        </button>
                    </div>
                </div>
            </TiltCard>
          </div>

        </div>
      </Section>
    </div>
  );
};