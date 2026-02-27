import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'motion/react';
import { 
  LineChart as RechartsLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Legend 
} from 'recharts';
import { 
  ArrowLeft, Thermometer, Activity, Clock, ShieldCheck, AlertTriangle, CheckCircle2, Play 
} from 'lucide-react';
import { format } from 'date-fns';
import { getMaturityData, getSensorData, calculateMaturityHistory, getTargetMaturities } from './utils/data';

interface DashboardProps {
  onBack: () => void;
}

export default function Dashboard({ onBack }: DashboardProps) {
  const [maturityRecords, setMaturityRecords] = useState<any[]>([]);
  const [sensorHistory, setSensorHistory] = useState<any[]>([]);
  
  const [selectedDistrict, setSelectedDistrict] = useState('Austin');
  const [selectedOpeningType, setSelectedOpeningType] = useState('Public Traffic');
  
  const [currentTimeIndex, setCurrentTimeIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const mData = getMaturityData();
    const sData = getSensorData();
    const history = calculateMaturityHistory(sData);
    
    setMaturityRecords(mData);
    setSensorHistory(history);
    setCurrentTimeIndex(Math.floor(history.length / 3)); // Start somewhere in the middle
  }, []);

  useEffect(() => {
    let interval: any;
    if (isPlaying && sensorHistory.length > 0) {
      interval = setInterval(() => {
        setCurrentTimeIndex(prev => {
          if (prev >= sensorHistory.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 500); // 500ms per step
    }
    return () => clearInterval(interval);
  }, [isPlaying, sensorHistory]);

  const districts = useMemo(() => {
    const unique = Array.from(new Set(maturityRecords.map(r => r.district)));
    return unique.sort();
  }, [maturityRecords]);

  const openingTypes = useMemo(() => {
    const unique = Array.from(new Set(maturityRecords.map(r => r.openingType)));
    return unique.sort();
  }, [maturityRecords]);

  const targets = useMemo(() => {
    return getTargetMaturities(maturityRecords, { district: selectedDistrict, openingType: selectedOpeningType });
  }, [maturityRecords, selectedDistrict, selectedOpeningType]);

  if (sensorHistory.length === 0) {
    return <div className="min-h-screen flex items-center justify-center text-slate-400">Loading data...</div>;
  }

  const currentData = sensorHistory[currentTimeIndex];
  const currentMaturity = currentData.maturity;
  
  // Calculate ETA
  // Find recent maturity rate (last 3 points)
  let maturityRate = 0;
  if (currentTimeIndex >= 3) {
    const past = sensorHistory[currentTimeIndex - 3];
    const dM = currentMaturity - past.maturity;
    const dT = currentData.elapsedHours - past.elapsedHours;
    maturityRate = dT > 0 ? dM / dT : 0;
  } else if (currentTimeIndex > 0) {
    const past = sensorHistory[0];
    const dM = currentMaturity - past.maturity;
    const dT = currentData.elapsedHours - past.elapsedHours;
    maturityRate = dT > 0 ? dM / dT : 0;
  }

  // Fallback rate if 0
  if (maturityRate === 0) maturityRate = 30; // 30 C-hr/hr

  const hoursToP50 = Math.max(0, (targets.p50 - currentMaturity) / maturityRate);
  const hoursToP90 = Math.max(0, (targets.p90 - currentMaturity) / maturityRate);

  let status = 'RED';
  if (currentMaturity >= targets.p90) status = 'GREEN';
  else if (currentMaturity >= targets.p50) status = 'YELLOW';

  const chartData = sensorHistory.slice(0, currentTimeIndex + 1).map(d => ({
    time: d.elapsedHours.toFixed(1),
    maturity: Math.round(d.maturity),
    temperature: d.temperatureC,
  }));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <button 
              onClick={onBack}
              className="p-2 rounded-full bg-slate-900 border border-slate-800 hover:bg-slate-800 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-slate-400" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                <Activity className="w-6 h-6 text-blue-400" />
                Live Maturity Dashboard
              </h1>
              <p className="text-sm text-slate-400">Sensor ID: TX-SENS-4092 • Placement: {format(new Date(sensorHistory[0].timestamp), 'MMM d, yyyy HH:mm')}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3 bg-slate-900/80 p-2 rounded-xl border border-slate-800">
            <div className="flex flex-col">
              <label className="text-[10px] uppercase tracking-wider text-slate-500 font-bold px-1">District</label>
              <select 
                value={selectedDistrict} 
                onChange={e => setSelectedDistrict(e.target.value)}
                className="bg-transparent text-sm text-slate-200 border-none outline-none cursor-pointer px-1"
              >
                {districts.map(d => <option key={d} value={d} className="bg-slate-900">{d}</option>)}
              </select>
            </div>
            <div className="w-px h-8 bg-slate-800"></div>
            <div className="flex flex-col">
              <label className="text-[10px] uppercase tracking-wider text-slate-500 font-bold px-1">Opening Type</label>
              <select 
                value={selectedOpeningType} 
                onChange={e => setSelectedOpeningType(e.target.value)}
                className="bg-transparent text-sm text-slate-200 border-none outline-none cursor-pointer px-1"
              >
                {openingTypes.map(t => <option key={t} value={t} className="bg-slate-900">{t}</option>)}
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Left Column - KPIs */}
          <div className="space-y-6">
            
            {/* Status Card */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`p-6 rounded-2xl border ${
                status === 'GREEN' ? 'bg-emerald-950/30 border-emerald-900/50' : 
                status === 'YELLOW' ? 'bg-amber-950/30 border-amber-900/50' : 
                'bg-rose-950/30 border-rose-900/50'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Decision Status</h3>
                {status === 'GREEN' && <CheckCircle2 className="w-6 h-6 text-emerald-400" />}
                {status === 'YELLOW' && <AlertTriangle className="w-6 h-6 text-amber-400" />}
                {status === 'RED' && <ShieldCheck className="w-6 h-6 text-rose-400" />}
              </div>
              
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${
                  status === 'GREEN' ? 'bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.8)]' : 
                  status === 'YELLOW' ? 'bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.8)]' : 
                  'bg-rose-400 shadow-[0_0_10px_rgba(244,63,94,0.8)]'
                }`} />
                <span className={`text-3xl font-bold tracking-tight ${
                  status === 'GREEN' ? 'text-emerald-400' : 
                  status === 'YELLOW' ? 'text-amber-400' : 
                  'text-rose-400'
                }`}>
                  {status === 'GREEN' ? 'OPEN' : status === 'YELLOW' ? 'CAUTION' : 'WAIT'}
                </span>
              </div>
              
              <p className="mt-3 text-sm text-slate-400">
                {status === 'GREEN' ? 'Conservative maturity target reached.' : 
                 status === 'YELLOW' ? 'Median target reached. Proceed with caution.' : 
                 'Maturity is below safe opening targets.'}
              </p>
            </motion.div>

            {/* Current Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                <div className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">Current Temp</div>
                <div className="text-2xl font-mono text-white">{currentData.temperatureC.toFixed(1)}°C</div>
              </div>
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
                <div className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">Elapsed Time</div>
                <div className="text-2xl font-mono text-white">{currentData.elapsedHours.toFixed(1)}h</div>
              </div>
              <div className="col-span-2 p-4 rounded-xl bg-slate-900 border border-slate-800">
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">Current Maturity</div>
                    <div className="text-3xl font-mono text-blue-400">{Math.round(currentMaturity)} <span className="text-sm text-slate-500">°C-hrs</span></div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">Rate</div>
                    <div className="text-sm font-mono text-slate-300">+{Math.round(maturityRate)}/hr</div>
                  </div>
                </div>
              </div>
            </div>

            {/* ETAs */}
            <div className="p-5 rounded-xl bg-slate-900 border border-slate-800">
              <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Estimated Time to Open</h3>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-300">Conservative (P90)</span>
                    <span className="font-mono font-bold text-white">{hoursToP90 > 0 ? `${hoursToP90.toFixed(1)} hrs` : 'Ready'}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, (currentMaturity / targets.p90) * 100)}%` }}
                    />
                  </div>
                  <div className="text-xs text-slate-500 mt-1 text-right">Target: {Math.round(targets.p90)} °C-hrs</div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-300">Typical (P50)</span>
                    <span className="font-mono font-bold text-white">{hoursToP50 > 0 ? `${hoursToP50.toFixed(1)} hrs` : 'Ready'}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-amber-500 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, (currentMaturity / targets.p50) * 100)}%` }}
                    />
                  </div>
                  <div className="text-xs text-slate-500 mt-1 text-right">Target: {Math.round(targets.p50)} °C-hrs</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column - Chart */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-1 p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col min-h-[400px]"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-white">Maturity Nomograph</h3>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">Time Control:</span>
                    <input 
                      type="range" 
                      min="0" 
                      max={sensorHistory.length - 1} 
                      value={currentTimeIndex}
                      onChange={(e) => setCurrentTimeIndex(parseInt(e.target.value))}
                      className="w-32 accent-blue-500"
                    />
                  </div>
                  <button 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 transition-colors text-sm font-medium border border-blue-500/30"
                  >
                    {isPlaying ? <Clock className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    {isPlaying ? 'Pause' : 'Live Replay'}
                  </button>
                </div>
              </div>
              
              <div className="flex-1 w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsLineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                    <XAxis 
                      dataKey="time" 
                      stroke="#64748b" 
                      tick={{ fill: '#64748b', fontSize: 12 }}
                      tickMargin={10}
                      label={{ value: 'Elapsed Time (Hours)', position: 'insideBottom', offset: -10, fill: '#94a3b8', fontSize: 12 }}
                    />
                    <YAxis 
                      yAxisId="left"
                      stroke="#64748b" 
                      tick={{ fill: '#64748b', fontSize: 12 }}
                      label={{ value: 'Maturity (°C-Hrs)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 12 }}
                    />
                    <YAxis 
                      yAxisId="right"
                      orientation="right"
                      stroke="#64748b" 
                      tick={{ fill: '#64748b', fontSize: 12 }}
                      domain={['auto', 'auto']}
                      label={{ value: 'Temperature (°C)', angle: 90, position: 'insideRight', fill: '#94a3b8', fontSize: 12 }}
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc' }}
                      itemStyle={{ color: '#e2e8f0' }}
                    />
                    <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: '12px', color: '#cbd5e1' }}/>
                    
                    <ReferenceLine yAxisId="left" y={targets.p90} stroke="#10b981" strokeDasharray="3 3" label={{ position: 'insideTopLeft', value: 'P90 Target', fill: '#10b981', fontSize: 12 }} />
                    <ReferenceLine yAxisId="left" y={targets.p50} stroke="#f59e0b" strokeDasharray="3 3" label={{ position: 'insideTopLeft', value: 'P50 Target', fill: '#f59e0b', fontSize: 12 }} />
                    
                    <Line 
                      yAxisId="left"
                      type="monotone" 
                      dataKey="maturity" 
                      name="Maturity"
                      stroke="#3b82f6" 
                      strokeWidth={3}
                      dot={false}
                      activeDot={{ r: 6, fill: '#3b82f6', stroke: '#0f172a', strokeWidth: 2 }}
                      isAnimationActive={false}
                    />
                    <Line 
                      yAxisId="right"
                      type="monotone" 
                      dataKey="temperature" 
                      name="Temperature"
                      stroke="#ef4444" 
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={false}
                      isAnimationActive={false}
                    />
                  </RechartsLineChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Audit Record */}
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-800 rounded-lg">
                  <ShieldCheck className="w-5 h-5 text-slate-400" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-white">Decision Record</h4>
                  <p className="text-xs text-slate-400">Save a snapshot of the current maturity and targets for auditing.</p>
                </div>
              </div>
              <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium rounded-lg transition-colors border border-slate-700">
                Save Record
              </button>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
