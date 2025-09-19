import { useState } from 'react';
import { useProcessManager } from '../hooks/useProcessManager';

export const ProcessManager = () => {
  const {
    processes,
    currentRunning,
    createProcess,
    killProcess,
    scheduleNext,
  } = useProcessManager();

  const [newProcessName, setNewProcessName] = useState('');
  const [newProcessPriority, setNewProcessPriority] = useState(0);

  const handleCreateProcess = () => {
    if (newProcessName.trim()) {
      createProcess(newProcessName.trim(), newProcessPriority);
      setNewProcessName('');
      setNewProcessPriority(0);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running': return 'bg-green-500 text-white';
      case 'ready': return 'bg-blue-500 text-white';
      case 'blocked': return 'bg-yellow-500 text-black';
      case 'terminated': return 'bg-red-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getPriorityColor = (priority: number) => {
    if (priority < -10) return 'text-red-400 font-bold';
    if (priority < 0) return 'text-orange-400';
    if (priority === 0) return 'text-green-400';
    return 'text-blue-400';
  };

  const liveProcesses = processes.filter(p => p.status !== 'terminated');
  const terminatedProcesses = processes.filter(p => p.status === 'terminated');

  return (
    <div className="p-6 bg-gradient-to-br from-slate-900 to-slate-800 min-h-screen text-white">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            Process Management System
          </h1>
          <p className="text-lg text-slate-300">
            Monitor and control system processes with real-time scheduling simulation
          </p>
        </header>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Process Creation */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">➕</span>
              Create New Process
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Process Name</label>
                <input
                  type="text"
                  value={newProcessName}
                  onChange={(e) => setNewProcessName(e.target.value)}
                  placeholder="Enter process name"
                  className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Priority</label>
                <input
                  type="number"
                  value={newProcessPriority}
                  onChange={(e) => setNewProcessPriority(parseInt(e.target.value) || 0)}
                  min="-20"
                  max="19"
                  className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-xs text-slate-400 mt-1">
                  Lower values = Higher priority (-20 to 19)
                </p>
              </div>
              <button
                onClick={handleCreateProcess}
                disabled={!newProcessName.trim()}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 disabled:cursor-not-allowed px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Create Process
              </button>
            </div>
          </div>

          {/* Scheduler Controls */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">⚡</span>
              Scheduler Controls
            </h2>
            <div className="space-y-4">
              <div className="bg-slate-700/50 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">Current Running Process</h3>
                {currentRunning ? (
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                    <span className="font-mono">
                      PID {currentRunning}: {processes.find(p => p.id === currentRunning)?.name}
                    </span>
                  </div>
                ) : (
                  <div className="text-slate-400">No process running</div>
                )}
              </div>
              <button
                onClick={scheduleNext}
                className="w-full bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Force Context Switch
              </button>
              <div className="bg-slate-700/50 p-3 rounded-lg">
                <div className="text-sm text-slate-300">
                  <div className="flex justify-between">
                    <span>Active Processes:</span>
                    <span className="font-mono">{liveProcesses.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Ready Queue:</span>
                    <span className="font-mono">{liveProcesses.filter(p => p.status === 'ready').length}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* System Stats */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">📊</span>
              System Statistics
            </h2>
            <div className="space-y-3">
              <div className="bg-slate-700/50 p-3 rounded-lg">
                <div className="text-sm font-medium text-slate-300 mb-2">CPU Utilization</div>
                <div className="w-full bg-slate-600 rounded-full h-2">
                  <div
                    className="bg-green-400 h-2 rounded-full transition-all duration-1000"
                    style={{ width: `${Math.min(liveProcesses.length * 15, 100)}%` }}
                  />
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  {Math.min(liveProcesses.length * 15, 100)}%
                </div>
              </div>
              <div className="bg-slate-700/50 p-3 rounded-lg">
                <div className="text-sm font-medium text-slate-300 mb-2">Memory Usage</div>
                <div className="text-xs text-slate-400">
                  {liveProcesses.reduce((sum, p) => sum + p.memoryUsage, 0).toLocaleString()} KB
                </div>
              </div>
              <div className="bg-slate-700/50 p-3 rounded-lg">
                <div className="text-sm font-medium text-slate-300 mb-2">Total CPU Time</div>
                <div className="text-xs text-slate-400">
                  {liveProcesses.reduce((sum, p) => sum + p.cpuTime, 0)} ms
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Process Table */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700 mb-6">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <span className="text-2xl">📋</span>
            Active Processes
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-600">
                  <th className="text-left p-3">PID</th>
                  <th className="text-left p-3">Name</th>
                  <th className="text-left p-3">Status</th>
                  <th className="text-left p-3">Priority</th>
                  <th className="text-left p-3">CPU Time</th>
                  <th className="text-left p-3">Memory</th>
                  <th className="text-left p-3">Parent</th>
                  <th className="text-left p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {liveProcesses.map((process) => (
                  <tr
                    key={process.id}
                    className={`border-b border-slate-700 hover:bg-slate-700/30 transition-colors ${
                      process.id === currentRunning ? 'bg-green-500/10' : ''
                    }`}
                  >
                    <td className="p-3 font-mono">{process.id}</td>
                    <td className="p-3 font-medium">{process.name}</td>
                    <td className="p-3">
                      <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(process.status)}`}>
                        {process.status}
                      </span>
                    </td>
                    <td className={`p-3 font-mono ${getPriorityColor(process.priority)}`}>
                      {process.priority}
                    </td>
                    <td className="p-3 font-mono">{process.cpuTime}ms</td>
                    <td className="p-3 font-mono">{process.memoryUsage.toLocaleString()}KB</td>
                    <td className="p-3 font-mono">{process.parentId || '-'}</td>
                    <td className="p-3">
                      <button
                        onClick={() => killProcess(process.id)}
                        className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-xs font-medium transition-colors"
                      >
                        Kill
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Terminated Processes */}
        {terminatedProcesses.length > 0 && (
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span className="text-2xl">💀</span>
              Terminated Processes
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
              {terminatedProcesses.slice(-6).map((process) => (
                <div key={process.id} className="bg-red-500/10 border border-red-500/30 p-3 rounded-lg">
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-sm">PID {process.id}</span>
                    <span className="text-red-400 text-xs">TERMINATED</span>
                  </div>
                  <div className="font-medium">{process.name}</div>
                  <div className="text-xs text-slate-400">
                    CPU Time: {process.cpuTime}ms | Memory: {process.memoryUsage.toLocaleString()}KB
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};