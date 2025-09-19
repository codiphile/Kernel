import { useState } from 'react';
import { KernelOverview } from './components/KernelOverview';
import { ProcessManager } from './components/ProcessManager';
import { MemoryManager } from './components/MemoryManager';
import { FileSystemManager } from './components/FileSystemManager';
import { DeviceManager } from './components/DeviceManager';

type AppView = 'overview' | 'processes' | 'memory' | 'filesystem' | 'devices';

function App() {
  const [currentView, setCurrentView] = useState<AppView>('overview');

  const navigation = [
    { id: 'overview', label: 'Kernel Overview', icon: '🏗️', component: KernelOverview },
    { id: 'processes', label: 'Process Manager', icon: '⚙️', component: ProcessManager },
    { id: 'memory', label: 'Memory Manager', icon: '🧠', component: MemoryManager },
    { id: 'filesystem', label: 'File System', icon: '📁', component: FileSystemManager },
    { id: 'devices', label: 'Device Drivers', icon: '🔌', component: DeviceManager },
  ];

  const CurrentComponent = navigation.find(nav => nav.id === currentView)?.component || KernelOverview;

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Navigation Header */}
      <nav className="bg-slate-800/90 backdrop-blur-sm border-b border-slate-700 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="text-2xl">🖥️</div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                OS Kernel Explorer
              </h1>
            </div>

            <div className="flex space-x-1">
              {navigation.map((nav) => (
                <button
                  key={nav.id}
                  onClick={() => setCurrentView(nav.id as AppView)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 ${
                    currentView === nav.id
                      ? 'bg-blue-600 text-white shadow-lg scale-105'
                      : 'text-slate-300 hover:text-white hover:bg-slate-700'
                  }`}
                >
                  <span className="text-lg">{nav.icon}</span>
                  <span className="hidden sm:inline">{nav.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="transition-all duration-500 ease-in-out">
        <CurrentComponent />
      </main>

      {/* Footer */}
      <footer className="bg-slate-800/50 border-t border-slate-700 py-6">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="text-slate-400 text-sm">
            <p className="mb-2">
              🎓 Educational Operating System Kernel Simulation
            </p>
            <p>
              Built with React, TypeScript, and Tailwind CSS •
              Demonstrating core OS concepts through interactive visualizations
            </p>
            <div className="mt-4 flex justify-center space-x-6 text-xs">
              <span>🔄 Real-time Process Scheduling</span>
              <span>🧠 Virtual Memory Management</span>
              <span>📁 File System Operations</span>
              <span>🔌 Device Driver Simulation</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
