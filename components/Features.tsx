import React from 'react';
import { Section } from './ui/Section';
import { TiltCard } from './ui/TiltCard';
import { Zap, ShieldCheck, TrendingUp, Cpu, Lock, Activity, Bot, MessageSquare, Repeat } from 'lucide-react';

const FeatureItem = ({ 
  icon: Icon, 
  title, 
  subtitle, 
  description,
  className = ""
}: { 
  icon: React.ElementType, 
  title: string, 
  subtitle: string, 
  description: string,
  className?: string
}) => (
  <TiltCard className={`h-full ${className}`}>
    <div className="p-8 h-full flex flex-col bg-slate-900 border border-slate-800 rounded-2xl hover:border-emerald-500/30 transition-all relative overflow-hidden group">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 p-32 bg-emerald-500/5 rounded-full blur-2xl translate-x-1/2 -translate-y-1/2 group-hover:bg-emerald-500/10 transition-colors"></div>

      <div className="w-12 h-12 bg-slate-800/80 rounded-lg flex items-center justify-center mb-6 text-emerald-400 border border-slate-700 shadow-lg relative z-10 group-hover:scale-110 transition-transform duration-300">
        <Icon size={24} strokeWidth={2.5} />
      </div>
      
      <div className="relative z-10">
        <p className="text-emerald-500 font-mono text-xs uppercase tracking-wider mb-2">{subtitle}</p>
        <h3 className="text-2xl font-bold text-white mb-4">{title}</h3>
        <p className="text-slate-400 leading-relaxed text-sm">
            {description}
        </p>
      </div>
    </div>
  </TiltCard>
);

export const Features: React.FC = () => {
  return (
    <Section id="features">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
        <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            The Zovio AI <span className="text-emerald-500">Infrastructure</span>
            </h2>
            <p className="text-slate-400 text-lg">
            We replace manual effort with deterministic code. Three core pillars to ensure no lead is left behind.
            </p>
        </div>
        <div className="hidden md:block">
            <div className="flex items-center gap-2 text-emerald-500 font-mono text-xs border border-emerald-500/30 px-3 py-1 rounded bg-emerald-500/10">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                SYSTEM ACTIVE
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-fr">
        {/* Large Item 1: Retention Engine */}
        <div className="md:col-span-2">
            <FeatureItem 
            icon={Repeat}
            title="The Retention Engine"
            subtitle="White-Label Fulfillment"
            description="We install this exact system for your clients. You resell it as a 'Tech Fee' or 'VIP Package'. You get the credit; we handle the automation. Stop client churn by fixing their operations."
            />
        </div>

        {/* Tall Item: Auto Gatekeeper */}
        <div className="md:row-span-2">
            <FeatureItem 
            icon={Bot}
            title="The Auto-Gatekeeper"
            subtitle="Qualify Agency Leads"
            description="Our bot asks: 'What is your monthly ad budget?' before you book a call. Stop wasting time pitching clients who can't afford your retainer. Auto-filters unqualified leads instantly."
            />
        </div>

        {/* Small Item: Slack Command Center */}
        <FeatureItem 
            icon={Activity}
            title="Slack Command Center"
            subtitle="Real-Time Pulse"
            description="Get a Slack alert when a high-ticket prospect books a call, OR when a client's lead count drops. Monitor your entire agency portfolio from one channel."
        />

        {/* Small Item: CRM Sync */}
        <FeatureItem 
            icon={Cpu}
            title="Universal CRM Sync"
            subtitle="Platform Agnostic"
            description="Whether you use HubSpot, GoHighLevel, or Salesforce, our infrastructure layers on top without breaking your current workflow."
        />

      </div>
    </Section>
  );
};