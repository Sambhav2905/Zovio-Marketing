import React from 'react';
import { Section } from './ui/Section';
import { SpotlightCard } from './ui/SpotlightCard';
import { Building2, Globe2, CheckCircle2, ArrowRight } from 'lucide-react';

interface SystemArchitectureProps {
  onOpenContact: () => void;
}

export const SystemArchitecture: React.FC<SystemArchitectureProps> = ({ onOpenContact }) => {
    return (
        <Section className="relative" id="system-architecture">
             <div className="text-center mb-16">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                  The Dual-Core Infrastructure
                </h2>
                <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                  Two distinct engines. Choose to optimize your internal operations, your client fulfillment, or unify both for maximum scale.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 max-w-6xl mx-auto">
                
                {/* COLUMN A: Internal Protocols */}
                <SpotlightCard className="h-full" spotlightColor="rgba(16, 185, 129, 0.15)">
                  <div className="p-8 md:p-10 flex flex-col h-full group">
                    <div className="absolute top-0 right-0 p-4 opacity-50">
                         <span className="text-slate-600 font-mono text-xs uppercase border border-slate-700 px-2 py-1 rounded">CORE_A</span>
                    </div>
                    
                    <div className="w-16 h-16 bg-slate-800 rounded-xl flex items-center justify-center text-emerald-400 mb-8 border border-slate-700 shadow-lg group-hover:scale-110 transition-transform">
                        <Building2 size={32} strokeWidth={1.5} />
                    </div>

                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Internal Protocols</h3>
                    <p className="text-emerald-500 font-mono text-sm uppercase tracking-wider mb-6">For Your Agency (You)</p>
                    
                    <p className="text-slate-400 text-lg mb-8 leading-relaxed flex-grow">
                        The infrastructure you need to stop burning your own ad spend. We install the systems to ensure you never miss an inbound opportunity.
                    </p>

                    <ul className="space-y-4 mb-8">
                        <li className="flex items-start gap-3">
                            <CheckCircle2 className="text-emerald-500 shrink-0 mt-1" size={20} />
                            <span className="text-slate-300">Instant "Speed-to-Lead" Response Engine</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <CheckCircle2 className="text-emerald-500 shrink-0 mt-1" size={20} />
                            <span className="text-slate-300">Budget Qualification Bot (Auto-Gatekeeper)</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <CheckCircle2 className="text-emerald-500 shrink-0 mt-1" size={20} />
                            <span className="text-slate-300">Sales Manager Alerts via Slack/SMS</span>
                        </li>
                    </ul>

                    <div className="pt-8 border-t border-slate-800 mt-auto">
                        <button 
                            onClick={onOpenContact} 
                            className="interactive w-full flex items-center justify-between text-left group/btn focus:outline-none"
                        >
                            <div>
                                <span className="block text-xs text-slate-500 uppercase tracking-widest font-mono mb-1">Target Result</span>
                                <span className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors">Close More Agency Deals</span>
                            </div>
                            <ArrowRight className="text-slate-600 group-hover:text-emerald-500 transition-colors group-hover:translate-x-1 transform" />
                        </button>
                    </div>
                  </div>
                </SpotlightCard>

                {/* COLUMN B: Partner Protocols */}
                <SpotlightCard className="h-full" spotlightColor="rgba(59, 130, 246, 0.15)">
                  <div className="p-8 md:p-10 flex flex-col h-full group">
                     <div className="absolute top-0 right-0 p-4 opacity-50">
                         <span className="text-slate-600 font-mono text-xs uppercase border border-slate-700 px-2 py-1 rounded">CORE_B</span>
                    </div>

                    <div className="w-16 h-16 bg-slate-800 rounded-xl flex items-center justify-center text-blue-400 mb-8 border border-slate-700 shadow-lg group-hover:scale-110 transition-transform">
                        <Globe2 size={32} strokeWidth={1.5} />
                    </div>

                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">Partner Protocols</h3>
                    <p className="text-blue-400 font-mono text-sm uppercase tracking-wider mb-6">For Your Clients (Them)</p>
                    
                    <p className="text-slate-400 text-lg mb-8 leading-relaxed flex-grow">
                        Stop client churn by fixing <i>their</i> operations. We deploy the same powerful infrastructure into your client's accounts, under your brand.
                    </p>

                    <ul className="space-y-4 mb-8">
                         <li className="flex items-start gap-3">
                            <CheckCircle2 className="text-blue-500 shrink-0 mt-1" size={20} />
                            <span className="text-slate-300">White-Label Response Engine Install</span>
                        </li>
                         <li className="flex items-start gap-3">
                            <CheckCircle2 className="text-blue-500 shrink-0 mt-1" size={20} />
                            <span className="text-slate-300">'Bad Lead' Proof (Audit Logs)</span>
                        </li>
                         <li className="flex items-start gap-3">
                            <CheckCircle2 className="text-blue-500 shrink-0 mt-1" size={20} />
                            <span className="text-slate-300">Generate "Tech Fee" Revenue</span>
                        </li>
                    </ul>

                    <div className="pt-8 border-t border-slate-800 mt-auto">
                         <button 
                            onClick={onOpenContact}
                            className="interactive w-full flex items-center justify-between text-left group/btn focus:outline-none"
                         >
                            <div>
                                <span className="block text-xs text-slate-500 uppercase tracking-widest font-mono mb-1">Target Result</span>
                                <span className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">Stop Client Churn</span>
                            </div>
                            <ArrowRight className="text-slate-600 group-hover:text-blue-500 transition-colors group-hover:translate-x-1 transform" />
                        </button>
                    </div>
                  </div>
                </SpotlightCard>

            </div>
        </Section>
    );
};