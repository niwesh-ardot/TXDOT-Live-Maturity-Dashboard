import React from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, BookOpen, Thermometer, Hammer, Database, LineChart, 
  Calculator, CheckCircle2, ArrowRight
} from 'lucide-react';

interface NomographExplanationProps {
  onBack: () => void;
}

const StepCard = ({ 
  number, title, description, icon: Icon, children, delay = 0 
}: { 
  number: string, title: string, description: string, icon: any, children?: React.ReactNode, delay?: number 
}) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, delay }}
    className="relative pl-8 md:pl-0"
  >
    {/* Timeline line for mobile */}
    <div className="absolute left-[15px] top-10 bottom-[-30px] w-0.5 bg-slate-800 md:hidden last:hidden"></div>
    
    <div className="grid md:grid-cols-12 gap-6 items-start">
      <div className="md:col-span-4 flex md:justify-end md:text-right relative">
        {/* Mobile Number/Icon */}
        <div className="absolute left-[-32px] top-1 md:hidden w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/50 flex items-center justify-center text-blue-400 font-bold text-sm z-10">
          {number}
        </div>
        
        <div className="hidden md:block">
          <div className="text-6xl font-black text-slate-800/50 mb-2 leading-none">{number}</div>
          <h3 className="text-xl font-bold text-slate-200 mb-2">{title}</h3>
          <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
        </div>
      </div>
      
      <div className="md:col-span-1 hidden md:flex justify-center relative">
        <div className="w-0.5 h-full bg-slate-800 absolute top-10 bottom-[-50px]"></div>
        <div className="w-12 h-12 rounded-full bg-slate-900 border-2 border-slate-700 flex items-center justify-center z-10 text-blue-400 shadow-lg shadow-blue-900/20">
          <Icon className="w-5 h-5" />
        </div>
      </div>
      
      <div className="md:col-span-7">
        <div className="md:hidden mb-4">
          <h3 className="text-xl font-bold text-slate-200 mb-2">{title}</h3>
          <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
        </div>
        
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm shadow-xl">
          {children}
        </div>
      </div>
    </div>
  </motion.div>
);

export default function NomographExplanation({ onBack }: NomographExplanationProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30 pb-24">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 rounded-full bg-slate-900 border border-slate-800 hover:bg-slate-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-slate-400" />
          </button>
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-blue-400" />
            <span className="font-semibold text-slate-200">How It Works</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 mt-12 md:mt-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-white leading-tight">
            Building the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Maturity Nomograph</span>
          </h1>
          <p className="text-lg text-slate-400 leading-relaxed">
            A step-by-step look at how we turn raw field data into a reliable, predictive tool for concrete opening decisions.
          </p>
        </motion.div>

        <div className="space-y-16 md:space-y-24">
          
          {/* Step 1 */}
          <StepCard 
            number="01" 
            title="The Core Concept" 
            description="Concrete strength isn't just about time; it's about time and temperature combined."
            icon={Calculator}
          >
            <h4 className="text-white font-medium mb-3 flex items-center gap-2">
              <Thermometer className="w-4 h-4 text-rose-400" />
              The Nurse-Saul Equation
            </h4>
            <p className="text-sm text-slate-300 mb-4 leading-relaxed">
              Concrete cures faster when it's warm and slower when it's cold. The "Maturity Method" calculates a single index that accounts for this history.
            </p>
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 font-mono text-center mb-4">
              <span className="text-blue-400">M</span> = Σ(max(0, <span className="text-rose-400">T_avg</span>) × <span className="text-emerald-400">Δt</span>)
            </div>
            <ul className="text-sm text-slate-400 space-y-2">
              <li><strong className="text-slate-300">M:</strong> Maturity Index (°C-Hours)</li>
              <li><strong className="text-slate-300">T_avg:</strong> Average temperature during the time interval</li>
              <li><strong className="text-slate-300">Δt:</strong> Time interval (Hours)</li>
            </ul>
          </StepCard>

          {/* Step 2 */}
          <StepCard 
            number="02" 
            title="Field Data Collection" 
            description="Gathering the ground truth from active construction sites across Texas."
            icon={Hammer}
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-950/50 rounded-xl border border-slate-800/50">
                <Thermometer className="w-5 h-5 text-rose-400 mb-2" />
                <h4 className="text-slate-200 font-medium text-sm mb-1">Temperature Logging</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Sensors are embedded in the fresh concrete slab, recording the internal temperature every 15-20 minutes.
                </p>
              </div>
              <div className="p-4 bg-slate-950/50 rounded-xl border border-slate-800/50">
                <Hammer className="w-5 h-5 text-amber-400 mb-2" />
                <h4 className="text-slate-200 font-medium text-sm mb-1">Cylinder Breaks</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Simultaneously, test cylinders are broken to measure actual compressive or flexural strength at specific times.
                </p>
              </div>
            </div>
            <div className="mt-4 p-3 bg-blue-950/30 border border-blue-900/50 rounded-lg text-sm text-blue-200/80">
              <strong>The Goal:</strong> Find the exact Maturity (°C-Hrs) at the moment the cylinder breaks hit the required strength for opening.
            </div>
          </StepCard>

          {/* Step 3 */}
          <StepCard 
            number="03" 
            title="Building the Dataset" 
            description="Aggregating historical opening data to understand regional and material variations."
            icon={Database}
          >
            <p className="text-sm text-slate-300 mb-4 leading-relaxed">
              We compile these field results into a massive dataset. For every successful opening, we record the context:
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {['District', 'Month', 'Opening Type', 'W/CM Ratio', '% SCM', 'Cement Type', 'Maturity at Opening'].map(tag => (
                <span key={tag} className="px-2.5 py-1 bg-slate-800 text-slate-300 text-xs rounded-md border border-slate-700">
                  {tag}
                </span>
              ))}
            </div>
            
            <div className="overflow-x-auto rounded-lg border border-slate-800">
              <table className="w-full text-left text-xs text-slate-400">
                <thead className="bg-slate-900 text-slate-300">
                  <tr>
                    <th className="px-3 py-2 font-medium">District</th>
                    <th className="px-3 py-2 font-medium">Type</th>
                    <th className="px-3 py-2 font-medium">W/CM</th>
                    <th className="px-3 py-2 font-medium text-right">Maturity Req.</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50 bg-slate-950/50">
                  <tr>
                    <td className="px-3 py-2">Austin</td>
                    <td className="px-3 py-2">Public Traffic</td>
                    <td className="px-3 py-2">0.42</td>
                    <td className="px-3 py-2 text-right font-mono text-blue-400">2694.0</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2">Houston</td>
                    <td className="px-3 py-2">Full Service</td>
                    <td className="px-3 py-2">0.39</td>
                    <td className="px-3 py-2 text-right font-mono text-blue-400">3091.0</td>
                  </tr>
                  <tr>
                    <td className="px-3 py-2">Beaumont</td>
                    <td className="px-3 py-2">Repair</td>
                    <td className="px-3 py-2">0.36</td>
                    <td className="px-3 py-2 text-right font-mono text-blue-400">1066.0</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </StepCard>

          {/* Step 4 */}
          <StepCard 
            number="04" 
            title="Statistical Targeting" 
            description="Calculating safe and typical targets based on the specific job context."
            icon={LineChart}
          >
            <p className="text-sm text-slate-300 mb-4 leading-relaxed">
              When a new job starts, the inspector inputs the job context (e.g., Austin, Public Traffic). The system filters the historical dataset to find similar jobs and calculates statistical percentiles.
            </p>
            
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-amber-950/20 border border-amber-900/30 flex items-start gap-3">
                <div className="p-1.5 bg-amber-500/20 rounded text-amber-400 font-mono text-xs font-bold mt-0.5">P50</div>
                <div>
                  <h4 className="text-sm font-medium text-amber-400 mb-1">Median Target (Typical)</h4>
                  <p className="text-xs text-slate-400">50% of historical similar jobs reached strength by this maturity. Used for general planning and ETA.</p>
                </div>
              </div>
              
              <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-900/30 flex items-start gap-3">
                <div className="p-1.5 bg-emerald-500/20 rounded text-emerald-400 font-mono text-xs font-bold mt-0.5">P90</div>
                <div>
                  <h4 className="text-sm font-medium text-emerald-400 mb-1">Conservative Target (Safe)</h4>
                  <p className="text-xs text-slate-400">90% of historical similar jobs reached strength by this maturity. This is the strict "Green Light" threshold.</p>
                </div>
              </div>
            </div>
          </StepCard>

          {/* Step 5 */}
          <StepCard 
            number="05" 
            title="The Live Nomograph" 
            description="Bringing it all together into a single, actionable dashboard."
            icon={CheckCircle2}
          >
            <div className="flex flex-col md:flex-row gap-4 items-center p-4 bg-slate-950/50 rounded-xl border border-slate-800/50">
              <div className="flex-1 text-center">
                <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">Live Sensor Data</div>
                <div className="font-mono text-blue-400 text-lg">M = 2450</div>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-600 hidden md:block" />
              <div className="flex-1 text-center">
                <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">Compare to Targets</div>
                <div className="font-mono text-emerald-400 text-lg">P90 = 2600</div>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-600 hidden md:block" />
              <div className="flex-1 text-center">
                <div className="text-xs text-slate-500 uppercase tracking-wider mb-2">Actionable ETA</div>
                <div className="font-mono text-white text-lg">~2.5 hrs</div>
              </div>
            </div>
            
            <p className="mt-4 text-sm text-slate-300 leading-relaxed">
              The dashboard plots the live maturity curve against the P50 and P90 reference lines. By calculating the current rate of maturity gain (slope of the curve), it projects exactly when the concrete will cross the safe threshold, turning the status <strong className="text-emerald-400">GREEN</strong>.
            </p>
          </StepCard>

        </div>
        
        <div className="mt-20 text-center pb-10">
          <button 
            onClick={onBack}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium transition-colors shadow-lg shadow-blue-900/20"
          >
            <LineChart className="w-5 h-5" />
            View the Live Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
