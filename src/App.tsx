import { useThreatStore } from './store'  // ← Uses your NEW store.ts
import './App.css'

export function App() {
  const { alerts, threats, addAlert, clearThreats } = useThreatStore()

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white p-8">
      <h1 className="text-4xl font-bold mb-8 text-center">🔒 Cybersecurity Dashboard</h1>
      
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        
        {/* Alerts Card */}
        <div className="bg-red-900/50 backdrop-blur-xl border border-red-500/30 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-red-300 mb-4">🚨 Active Alerts</h2>
          <div className="text-5xl font-black text-red-400 mb-6">{alerts}</div>
          <button 
            className="w-full bg-red-600 hover:bg-red-500 text-xl font-bold py-4 px-6 rounded-xl transition-all duration-200"
            onClick={addAlert}
          >
            New Alert
          </button>
        </div>
        
        {/* Threats Card */}
        <div className="bg-blue-900/50 backdrop-blur-xl border border-blue-500/30 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-blue-300 mb-4">⚠️ Threats</h2>
          <div className="text-5xl font-black text-blue-400 mb-6">{threats.length}</div>
          <button 
            className="w-full bg-blue-600 hover:bg-blue-500 text-xl font-bold py-4 px-6 rounded-xl transition-all duration-200"
            onClick={clearThreats}
          >
            Clear All
          </button>
        </div>

        {/* Status Card */}
        <div className="bg-green-900/50 backdrop-blur-xl border border-green-500/30 rounded-2xl p-8 md:col-span-2 lg:col-span-1">
          <h2 className="text-2xl font-bold text-green-300 mb-4">🛡️ System Status</h2>
          <div className="text-xl space-y-2">
            <div>✅ Firewall: Active</div>
            <div>✅ IDS/IPS: Running</div>
            <div>⚠️  VPN: 47 users</div>
          </div>
        </div>
      </div>

      {/* Threats List */}
      <div className="max-w-4xl mx-auto bg-gray-900/50 backdrop-blur-xl border border-gray-700 rounded-2xl p-8">
        <h2 className="text-3xl font-bold mb-6">📋 Recent Threats</h2>
        <div className="grid gap-4">
          {threats.map((threat, i) => (
            <div key={i} className="flex justify-between items-center p-4 bg-gray-800/50 hover:bg-gray-700 rounded-xl border-l-4 border-red-500">
              <span className="font-semibold text-lg">{threat}</span>
              <span className="text-sm text-gray-400 bg-gray-700 px-3 py-1 rounded-full">
                2min ago
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack Footer */}
      <div className="mt-12 text-center text-gray-400 text-sm">
        <p>React + TypeScript + Zustand + Tailwind CSS</p>
      </div>
    </div>
  )
}

export default App;
