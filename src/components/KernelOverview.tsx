import { useState } from 'react';

interface KernelModule {
  name: string;
  description: string;
  icon: string;
  active: boolean;
}

export const KernelOverview = () => {
  const [selectedModule, setSelectedModule] = useState<string | null>(null);

  const kernelModules: KernelModule[] = [
    {
      name: 'Process Management',
      description: 'Handles process creation, scheduling, and termination',
      icon: '⚙️',
      active: true,
    },
    {
      name: 'Memory Management',
      description: 'Manages virtual memory, paging, and memory allocation',
      icon: '🧠',
      active: true,
    },
    {
      name: 'File System',
      description: 'Provides file operations and storage management',
      icon: '📁',
      active: true,
    },
    {
      name: 'Device Drivers',
      description: 'Interfaces with hardware devices and peripherals',
      icon: '🔌',
      active: true,
    },
    {
      name: 'Network Stack',
      description: 'Handles network protocols and communication',
      icon: '🌐',
      active: false,
    },
    {
      name: 'Security Module',
      description: 'Enforces access control and security policies',
      icon: '🛡️',
      active: false,
    },
  ];

  const kernelLayers = [
    {
      name: 'Applications',
      description: 'User applications and programs',
      color: 'bg-blue-500',
      textColor: 'text-white',
    },
    {
      name: 'System Calls',
      description: 'Interface between user space and kernel space',
      color: 'bg-purple-500',
      textColor: 'text-white',
    },
    {
      name: 'Kernel Services',
      description: 'Core kernel functionality and services',
      color: 'bg-green-500',
      textColor: 'text-white',
    },
    {
      name: 'Hardware Abstraction',
      description: 'Hardware abstraction layer',
      color: 'bg-orange-500',
      textColor: 'text-white',
    },
    {
      name: 'Hardware',
      description: 'Physical hardware components',
      color: 'bg-gray-600',
      textColor: 'text-white',
    },
  ];

  return (
    <div className="p-6 bg-gradient-to-br from-slate-900 to-slate-800 min-h-screen text-white">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Operating System Kernel
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Explore the core components and functionality of an operating system kernel.
            The kernel is the heart of the OS, managing hardware resources and providing
            essential services to applications.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Kernel Architecture */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <span className="text-3xl">🏗️</span>
              Kernel Architecture
            </h2>
            <div className="space-y-3">
              {kernelLayers.map((layer, index) => (
                <div
                  key={layer.name}
                  className={`${layer.color} ${layer.textColor} p-4 rounded-lg transition-all duration-300 hover:scale-105 cursor-pointer`}
                  onClick={() => setSelectedModule(layer.name)}
                >
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold text-lg">{layer.name}</h3>
                    <span className="text-sm opacity-75">Layer {index + 1}</span>
                  </div>
                  <p className="text-sm mt-1 opacity-90">{layer.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Kernel Modules */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <span className="text-3xl">🔧</span>
              Kernel Modules
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {kernelModules.map((module) => (
                <div
                  key={module.name}
                  className={`p-4 rounded-lg border-2 transition-all duration-300 cursor-pointer ${
                    module.active
                      ? 'border-green-500 bg-green-500/10 hover:bg-green-500/20'
                      : 'border-gray-500 bg-gray-500/10 hover:bg-gray-500/20'
                  } ${selectedModule === module.name ? 'ring-2 ring-blue-400' : ''}`}
                  onClick={() => setSelectedModule(module.name)}
                >
                  <div className="text-center">
                    <div className="text-3xl mb-2">{module.icon}</div>
                    <h3 className="font-semibold text-sm mb-1">{module.name}</h3>
                    <div className={`w-3 h-3 rounded-full mx-auto ${
                      module.active ? 'bg-green-400' : 'bg-gray-400'
                    }`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Selected Module Details */}
        {selectedModule && (
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700 mb-8">
            <h2 className="text-2xl font-bold mb-4">
              {selectedModule} Details
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <h3 className="font-semibold text-blue-400">Key Functions</h3>
                <ul className="text-sm text-slate-300 space-y-1">
                  {selectedModule === 'Process Management' && (
                    <>
                      <li>• Process creation and termination</li>
                      <li>• CPU scheduling algorithms</li>
                      <li>• Inter-process communication</li>
                      <li>• Thread management</li>
                    </>
                  )}
                  {selectedModule === 'Memory Management' && (
                    <>
                      <li>• Virtual memory management</li>
                      <li>• Page replacement algorithms</li>
                      <li>• Memory allocation/deallocation</li>
                      <li>• Memory protection</li>
                    </>
                  )}
                  {selectedModule === 'File System' && (
                    <>
                      <li>• File creation and deletion</li>
                      <li>• Directory management</li>
                      <li>• Disk space allocation</li>
                      <li>• File permissions and security</li>
                    </>
                  )}
                  {selectedModule === 'Device Drivers' && (
                    <>
                      <li>• Hardware abstraction</li>
                      <li>• Interrupt handling</li>
                      <li>• I/O request processing</li>
                      <li>• Device configuration</li>
                    </>
                  )}
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold text-green-400">Algorithms Used</h3>
                <ul className="text-sm text-slate-300 space-y-1">
                  {selectedModule === 'Process Management' && (
                    <>
                      <li>• Round Robin scheduling</li>
                      <li>• Priority scheduling</li>
                      <li>• Shortest Job First</li>
                      <li>• Multilevel feedback queue</li>
                    </>
                  )}
                  {selectedModule === 'Memory Management' && (
                    <>
                      <li>• LRU (Least Recently Used)</li>
                      <li>• FIFO (First In, First Out)</li>
                      <li>• Optimal page replacement</li>
                      <li>• Buddy system allocation</li>
                    </>
                  )}
                  {selectedModule === 'File System' && (
                    <>
                      <li>• B-tree indexing</li>
                      <li>• First-fit allocation</li>
                      <li>• Journaling</li>
                      <li>• Copy-on-write</li>
                    </>
                  )}
                  {selectedModule === 'Device Drivers' && (
                    <>
                      <li>• Interrupt-driven I/O</li>
                      <li>• DMA (Direct Memory Access)</li>
                      <li>• Polling mechanisms</li>
                      <li>• Buffer management</li>
                    </>
                  )}
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="font-semibold text-purple-400">Performance Metrics</h3>
                <ul className="text-sm text-slate-300 space-y-1">
                  {selectedModule === 'Process Management' && (
                    <>
                      <li>• CPU utilization: 85%</li>
                      <li>• Context switch time: 2ms</li>
                      <li>• Average wait time: 15ms</li>
                      <li>• Throughput: 120 processes/sec</li>
                    </>
                  )}
                  {selectedModule === 'Memory Management' && (
                    <>
                      <li>• Page fault rate: 0.1%</li>
                      <li>• Memory utilization: 78%</li>
                      <li>• Swap rate: 5 pages/sec</li>
                      <li>• Allocation time: 0.5ms</li>
                    </>
                  )}
                  {selectedModule === 'File System' && (
                    <>
                      <li>• Disk utilization: 65%</li>
                      <li>• Average seek time: 8ms</li>
                      <li>• Throughput: 150 MB/s</li>
                      <li>• Cache hit rate: 92%</li>
                    </>
                  )}
                  {selectedModule === 'Device Drivers' && (
                    <>
                      <li>• Interrupt latency: 1ms</li>
                      <li>• I/O completion time: 12ms</li>
                      <li>• Device utilization: 70%</li>
                      <li>• Error rate: 0.01%</li>
                    </>
                  )}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Interactive Demo Navigation */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
          <h2 className="text-2xl font-bold mb-6 text-center">
            Interactive Kernel Demonstrations
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: 'Process Manager', icon: '⚙️', color: 'bg-blue-600 hover:bg-blue-700' },
              { name: 'Memory Manager', icon: '🧠', color: 'bg-purple-600 hover:bg-purple-700' },
              { name: 'File System', icon: '📁', color: 'bg-green-600 hover:bg-green-700' },
              { name: 'Device Drivers', icon: '🔌', color: 'bg-orange-600 hover:bg-orange-700' },
            ].map((demo) => (
              <button
                key={demo.name}
                className={`${demo.color} text-white p-6 rounded-xl transition-all duration-300 transform hover:scale-105 active:scale-95`}
                onClick={() => setSelectedModule(demo.name)}
              >
                <div className="text-4xl mb-3">{demo.icon}</div>
                <div className="font-semibold">{demo.name}</div>
                <div className="text-sm opacity-75 mt-1">Click to explore</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};