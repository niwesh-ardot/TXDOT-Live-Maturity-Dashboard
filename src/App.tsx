/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Thermometer, Activity, CheckCircle2, ShieldCheck, 
  Server, Wifi, Smartphone, LineChart, Download, FileText, 
  ArrowRight, AlertTriangle, HardHat, Database, LayoutDashboard,
  Clock, Play, ChevronRight, BookOpen
} from 'lucide-react';
import Dashboard from './Dashboard';
import NomographExplanation from './NomographExplanation';

const Card = ({ children, className = '', delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    className={`bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-md hover:border-slate-700/80 transition-all duration-300 ${className}`}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [showDashboard, setShowDashboard] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  if (showDashboard) {
    return <Dashboard onBack={() => setShowDashboard(false)} />;
  }
  
  if (showExplanation) {
    return <NomographExplanation onBack={() => setShowExplanation(false)} />;
  }

  return (
    <div className="min-h-screen font-sans selection:bg-blue-500/30">
      <div className="max-w-6xl mx-auto px-4 py-16 md:py-24">
        
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-slate-700/50 text-slate-300 text-sm font-medium mb-8 shadow-sm">
            <HardHat className="w-4 h-4 text-amber-400" />
            <span>TxDOT Field Decision Support</span>
            <span className="text-slate-600">•</span>
            <Thermometer className="w-4 h-4 text-rose-400" />
            <span>Temperature → Maturity</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-white leading-tight">
            Live Maturity Dashboard <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              for Opening-to-Traffic
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 leading-relaxed">
            Inspectors already have a temperature sensor in the fresh slab. We turn that live feed into a clear, auditable <strong className="text-emerald-400 font-medium">“green light”</strong> time for opening the lane, using a Texas-wide maturity nomograph model.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* 1. The Problem */}
          <Card className="md:col-span-2" delay={0.1}>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-rose-500/10 rounded-xl border border-rose-500/20">
                <AlertTriangle className="w-5 h-5 text-rose-400" />
              </div>
              <h2 className="text-xl font-semibold text-slate-100">The Problem</h2>
            </div>
            
            <p className="text-slate-300 mb-6 text-lg">
              After concrete paving, everyone asks: <strong className="text-white">“When can we open this section to traffic?”</strong>
            </p>
            
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-slate-950/50 border border-slate-800/50">
                <Activity className="w-5 h-5 text-slate-400 mb-3" />
                <h3 className="text-sm font-medium text-slate-200 mb-2">On-site reality</h3>
                <p className="text-xs text-slate-400 leading-relaxed">Strength tests aren't always available in real time. Decisions rely on experience or waiting “just to be safe.”</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-950/50 border border-slate-800/50">
                <Clock className="w-5 h-5 text-amber-400 mb-3" />
                <h3 className="text-sm font-medium text-slate-200 mb-2">Opening too early</h3>
                <p className="text-xs text-slate-400 leading-relaxed">Risk of early-age damage, cracking, joint distress, or loss of long-term durability.</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-950/50 border border-slate-800/50">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 mb-3" />
                <h3 className="text-sm font-medium text-slate-200 mb-2">Waiting too long</h3>
                <p className="text-xs text-slate-400 leading-relaxed">Unnecessary lane closures, increased user delay, and expensive contractor downtime.</p>
              </div>
            </div>
          </Card>

          {/* 2. Success Metrics */}
          <Card delay={0.2}>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              </div>
              <h2 className="text-xl font-semibold text-slate-100">What Success Looks Like</h2>
            </div>
            
            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="p-3 rounded-xl bg-slate-950/50 border border-slate-800/50">
                <div className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-semibold">Inspector Sees</div>
                <div className="font-mono text-slate-200">One ETA</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-950/50 border border-slate-800/50">
                <div className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-semibold">Conservative</div>
                <div className="font-mono text-slate-200">P90 ETA</div>
              </div>
              <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-900/50">
                <div className="text-xs text-emerald-500/70 mb-1 uppercase tracking-wider font-semibold">Status</div>
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-xs font-mono font-bold">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  GREEN
                </div>
              </div>
              <div className="p-3 rounded-xl bg-blue-950/30 border border-blue-900/50">
                <div className="text-xs text-blue-500/70 mb-1 uppercase tracking-wider font-semibold">Audit Trail</div>
                <div className="font-mono text-blue-300 flex items-center gap-1.5 text-sm">
                  <ShieldCheck className="w-4 h-4" /> Saved
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              <strong className="text-slate-400">P90</strong> = conservative target (safer). <br/>
              <strong className="text-slate-400">P50</strong> = typical target (faster).
            </p>
          </Card>

          {/* 3. How it works */}
          <Card className="md:col-span-2" delay={0.3}>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-blue-500/10 rounded-xl border border-blue-500/20">
                <Server className="w-5 h-5 text-blue-400" />
              </div>
              <h2 className="text-xl font-semibold text-slate-100">How It Works</h2>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-4">
              {[
                { step: "A", title: "Sensor streams temp", desc: "A device in the slab reports temperature every few minutes." },
                { step: "B", title: "Compute maturity", desc: "Nurse-Saul maturity with T0=0°C. Output is °C-hours." },
                { step: "C", title: "Pick job context", desc: "Inspector selects district, month, W/CM, %SCM, opening type." },
                { step: "D", title: "Target maturity", desc: "System estimates maturity needed: median (P50) & conservative (P90)." },
                { step: "E", title: "Calculate ETA", desc: "Compare current maturity to target and compute time remaining." },
                { step: "F", title: "Clear call", desc: "GREEN when current ≥ target(P90). Saves decision record." }
              ].map((item, i) => (
                <div key={i} className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-800 text-slate-400 flex items-center justify-center text-xs font-bold font-mono border border-slate-700">
                    {item.step}
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-slate-200 mb-0.5">{item.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* 4. Inspector View */}
          <Card delay={0.4}>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-purple-500/10 rounded-xl border border-purple-500/20">
                <LayoutDashboard className="w-5 h-5 text-purple-400" />
              </div>
              <h2 className="text-xl font-semibold text-slate-100">Inspector View</h2>
            </div>
            
            <ul className="space-y-4">
              <li className="flex gap-3 items-start">
                <LineChart className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-300 leading-relaxed"><strong className="text-slate-200 font-medium">Nomograph view:</strong> maturity vs elapsed time curve, with P50/P90 targets.</span>
              </li>
              <li className="flex gap-3 items-start">
                <Activity className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-300 leading-relaxed"><strong className="text-slate-200 font-medium">KPIs:</strong> maturity now, target maturity, ETA to open, conservative ETA.</span>
              </li>
              <li className="flex gap-3 items-start">
                <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-300 leading-relaxed"><strong className="text-slate-200 font-medium">Decision status:</strong> GREEN / YELLOW / RED.</span>
              </li>
              <li className="flex gap-3 items-start">
                <ShieldCheck className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-300 leading-relaxed"><strong className="text-slate-200 font-medium">Decision record:</strong> saved snapshot for later audit.</span>
              </li>
            </ul>
          </Card>

          {/* 5. Architecture */}
          <Card className="md:col-span-3" delay={0.5}>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-slate-100/10 rounded-xl border border-slate-700">
                <Wifi className="w-5 h-5 text-slate-200" />
              </div>
              <h2 className="text-xl font-semibold text-slate-100">System Architecture</h2>
              <span className="ml-auto text-xs font-medium px-2.5 py-1 rounded-full bg-slate-800 text-slate-400 border border-slate-700 hidden sm:inline-block">Option 3: Cloud + Live Dashboard</span>
            </div>
            
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-6 bg-slate-950/50 rounded-2xl border border-slate-800/80">
              <div className="flex-1 w-full p-5 rounded-xl bg-slate-900 border border-slate-700/50 text-center relative shadow-lg">
                <Thermometer className="w-8 h-8 text-slate-400 mx-auto mb-3" />
                <div className="font-semibold text-slate-200 mb-1">Concrete Sensor</div>
                <div className="text-xs text-slate-400">Streams temperature<br/><span className="font-mono text-slate-500 mt-1 block">(timestamp, °C)</span></div>
              </div>
              
              <ArrowRight className="w-6 h-6 text-slate-600 rotate-90 md:rotate-0 shrink-0" />
              
              <div className="flex-1 w-full p-5 rounded-xl bg-slate-900 border border-slate-700/50 text-center relative shadow-lg">
                <Smartphone className="w-8 h-8 text-slate-400 mx-auto mb-3" />
                <div className="font-semibold text-slate-200 mb-1">Gateway</div>
                <div className="text-xs text-slate-400">Phone / Tablet / Hub<br/><span className="text-blue-400/80 mt-1 block">Posts to cloud API</span></div>
              </div>
              
              <ArrowRight className="w-6 h-6 text-slate-600 rotate-90 md:rotate-0 shrink-0" />
              
              <div className="flex-1 w-full p-5 rounded-xl bg-blue-900/20 border border-blue-700/50 text-center relative shadow-lg shadow-blue-900/10">
                <Database className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                <div className="font-semibold text-blue-100 mb-1">Cloud API</div>
                <div className="text-xs text-blue-300/70">Stores readings & inputs<br/>Computes maturity & ETA</div>
              </div>
              
              <ArrowRight className="w-6 h-6 text-slate-600 rotate-90 md:rotate-0 shrink-0" />
              
              <div className="flex-1 w-full p-5 rounded-xl bg-emerald-900/20 border border-emerald-700/50 text-center relative shadow-lg shadow-emerald-900/10">
                <LayoutDashboard className="w-8 h-8 text-emerald-400 mx-auto mb-3" />
                <div className="font-semibold text-emerald-100 mb-1">Web Dashboard</div>
                <div className="text-xs text-emerald-300/70">Nomograph view<br/><span className="text-emerald-400 font-medium mt-1 block">GREEN light time</span></div>
              </div>
            </div>
            <p className="text-sm text-slate-400 mt-4 text-center">
              Works for one project or statewide rollup. Each job gets a sensor ID + inputs. All calculations and decision records are centralized.
            </p>
          </Card>

          {/* 6. Inputs & Outputs */}
          <Card delay={0.6}>
            <h2 className="text-lg font-semibold text-slate-100 mb-4">Inputs & Outputs</h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">One-time Inputs</h3>
                <div className="flex flex-wrap gap-2">
                  {['District', 'Month', 'W/CM', '%SCM', 'Opening Type', 'Start Time', 'Sensor ID'].map(tag => (
                    <span key={tag} className="px-2 py-1 bg-slate-800 text-slate-300 text-xs rounded-md border border-slate-700">{tag}</span>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Live Stream</h3>
                <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 font-mono text-[11px] text-slate-400 leading-relaxed overflow-x-auto">
                  timestamp, temperature_C<br/>
                  2026-07-15T06:00:00Z, 28.0<br/>
                  2026-07-15T06:20:00Z, 28.8<br/>
                  <span className="text-slate-600">...</span>
                </div>
              </div>
            </div>
          </Card>

          {/* 7. Demo */}
          <Card delay={0.7}>
            <h2 className="text-lg font-semibold text-slate-100 mb-4">Live Demo</h2>
            <p className="text-sm text-slate-300 mb-5 italic border-l-2 border-blue-500/50 pl-3 py-1">
              “We replay a sensor temperature feed into the cloud API, and the dashboard shows maturity and the estimated opening time updating live.”
            </p>
            
            <div className="space-y-3">
              <button onClick={() => setShowDashboard(true)} className="flex items-center gap-3 p-3 rounded-xl bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 transition-colors group w-full text-left">
                <Play className="w-5 h-5 text-blue-400 group-hover:text-blue-300 transition-colors" />
                <span className="text-sm font-medium text-blue-300 group-hover:text-blue-200">Open live dashboard</span>
              </button>
              <button onClick={() => setShowExplanation(true)} className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700 transition-colors group w-full text-left">
                <BookOpen className="w-5 h-5 text-emerald-400 group-hover:text-emerald-300 transition-colors" />
                <span className="text-sm font-medium text-emerald-300 group-hover:text-emerald-200">How the Nomograph Works</span>
              </button>
              <a href="sandbox:/mnt/data/txdot_live_maturity_dashboard_package.zip" className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700 transition-colors group">
                <Download className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
                <span className="text-sm font-medium text-slate-200 group-hover:text-white">Download prototype package</span>
              </a>
              <a href="sandbox:/mnt/data/sample_sensor_temperature_history.csv" className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700 transition-colors group">
                <FileText className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
                <span className="text-sm font-medium text-slate-200 group-hover:text-white">Sample sensor CSV</span>
              </a>
            </div>
          </Card>

          {/* 8. Why it matters */}
          <Card delay={0.8}>
            <h2 className="text-lg font-semibold text-slate-100 mb-4">Why It Matters</h2>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <ChevronRight className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-300"><strong className="text-slate-200">Research:</strong> district-specific calibration and uncertainty bands (P50 vs P90).</span>
              </li>
              <li className="flex gap-3">
                <ChevronRight className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-300"><strong className="text-slate-200">Implementation:</strong> screen and workflow match how inspectors actually operate.</span>
              </li>
              <li className="flex gap-3">
                <ChevronRight className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-300"><strong className="text-slate-200">Auditability:</strong> saved decision records are crucial for agency adoption.</span>
              </li>
              <li className="flex gap-3">
                <ChevronRight className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-sm text-slate-300"><strong className="text-slate-200">Scalability:</strong> works for one site, then scales statewide.</span>
              </li>
            </ul>
          </Card>

        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="mt-16 text-center text-xs text-slate-500"
        >
          Built on 2026-02-27. Prototype logic uses a hypothetical Texas dataset; real deployment requires calibration with Texas field data and agreed opening criteria.
        </motion.div>
      </div>
    </div>
  );
}
