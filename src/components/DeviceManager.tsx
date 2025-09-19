import { useState } from 'react';
import { useDeviceManager } from '../hooks/useDeviceManager';

export const DeviceManager = () => {
  const {
    devices,
    ioQueue,
    completedRequests,
    addDevice,
    removeDevice,
    createIORequest,
    simulateDeviceActivity,
    getDeviceStats,
  } = useDeviceManager();

  const [selectedTab, setSelectedTab] = useState<'devices' | 'io' | 'add'>('devices');
  const [newDevice, setNewDevice] = useState({
    name: '',
    type: 'storage' as 'storage' | 'network' | 'input' | 'display' | 'audio',
    driver: '',
    throughput: 100,
  });
  const [ioRequest, setIoRequest] = useState({
    deviceId: '',
    operation: 'read' as 'read' | 'write',
    data: '',
    priority: 0,
  });

  const stats = getDeviceStats();

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case 'storage': return '💾';
      case 'network': return '🌐';
      case 'input': return '⌨️';
      case 'display': return '🖥️';
      case 'audio': return '🔊';
      default: return '📱';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'connected': return 'bg-green-500 text-white';
      case 'busy': return 'bg-yellow-500 text-black';
      case 'error': return 'bg-red-500 text-white';
      case 'disconnected': return 'bg-gray-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getRequestStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-blue-500 text-white';
      case 'processing': return 'bg-yellow-500 text-black';
      case 'completed': return 'bg-green-500 text-white';
      case 'failed': return 'bg-red-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const handleAddDevice = () => {
    if (newDevice.name.trim() && newDevice.driver.trim()) {
      addDevice(newDevice);
      setNewDevice({
        name: '',
        type: 'storage',
        driver: '',
        throughput: 100,
      });
    }
  };

  const handleCreateIORequest = () => {
    if (ioRequest.deviceId && ioRequest.data.trim()) {
      createIORequest(ioRequest.deviceId, ioRequest.operation, ioRequest.data, ioRequest.priority);
      setIoRequest({
        deviceId: '',
        operation: 'read',
        data: '',
        priority: 0,
      });
    }
  };

  const formatTimestamp = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  return (
    <div className="p-6 bg-gradient-to-br from-slate-900 to-slate-800 min-h-screen text-white">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
            Device Driver Manager
          </h1>
          <p className="text-lg text-slate-300">
            Monitor and control hardware devices, drivers, and I/O operations
          </p>
        </header>

        {/* System Stats Overview */}
        <div className="grid md:grid-cols-5 gap-4 mb-8">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700">
            <div className="text-sm text-slate-400 mb-1">Total Devices</div>
            <div className="text-2xl font-bold">{stats.total}</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700">
            <div className="text-sm text-slate-400 mb-1">Connected</div>
            <div className="text-2xl font-bold text-green-400">{stats.connected}</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700">
            <div className="text-sm text-slate-400 mb-1">I/O Queue</div>
            <div className="text-2xl font-bold text-blue-400">{stats.queueLength}</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700">
            <div className="text-sm text-slate-400 mb-1">Total Interrupts</div>
            <div className="text-2xl font-bold text-purple-400">{stats.totalInterrupts}</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700">
            <button
              onClick={simulateDeviceActivity}
              className="w-full bg-orange-600 hover:bg-orange-700 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Simulate Activity
            </button>
          </div>
        </div>

        {/* Device Type Distribution */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 mb-8">
          <h2 className="text-xl font-bold mb-4">Device Type Distribution</h2>
          <div className="grid md:grid-cols-5 gap-4">
            {Object.entries(stats.byType).map(([type, count]) => (
              <div key={type} className="text-center">
                <div className="text-3xl mb-2">{getDeviceIcon(type)}</div>
                <div className="font-semibold capitalize">{type}</div>
                <div className="text-2xl font-bold text-blue-400">{count}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700 mb-8">
          <div className="flex border-b border-slate-700">
            <button
              onClick={() => setSelectedTab('devices')}
              className={`px-6 py-3 font-medium transition-colors ${
                selectedTab === 'devices'
                  ? 'bg-orange-600 text-white border-b-2 border-orange-400'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              🔌 Device List
            </button>
            <button
              onClick={() => setSelectedTab('io')}
              className={`px-6 py-3 font-medium transition-colors ${
                selectedTab === 'io'
                  ? 'bg-orange-600 text-white border-b-2 border-orange-400'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              📊 I/O Operations
            </button>
            <button
              onClick={() => setSelectedTab('add')}
              className={`px-6 py-3 font-medium transition-colors ${
                selectedTab === 'add'
                  ? 'bg-orange-600 text-white border-b-2 border-orange-400'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              ➕ Add Device
            </button>
          </div>

          <div className="p-6">
            {selectedTab === 'devices' && (
              <div>
                <h3 className="text-lg font-semibold mb-4">Connected Devices</h3>
                <div className="grid lg:grid-cols-2 gap-4">
                  {devices.map((device) => (
                    <div
                      key={device.id}
                      className="bg-slate-700/50 p-4 rounded-lg border border-slate-600 hover:border-slate-500 transition-colors"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{getDeviceIcon(device.type)}</span>
                          <div>
                            <h4 className="font-semibold">{device.name}</h4>
                            <p className="text-sm text-slate-400">{device.id}</p>
                          </div>
                        </div>
                        <span className={`px-2 py-1 rounded text-xs ${getStatusColor(device.status)}`}>
                          {device.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-slate-400">Driver:</span>
                          <div className="font-mono">{device.driver}</div>
                        </div>
                        <div>
                          <span className="text-slate-400">Type:</span>
                          <div className="capitalize">{device.type}</div>
                        </div>
                        <div>
                          <span className="text-slate-400">Throughput:</span>
                          <div className="font-mono">{device.throughput} MB/s</div>
                        </div>
                        <div>
                          <span className="text-slate-400">Interrupts:</span>
                          <div className="font-mono">{device.interrupts}</div>
                        </div>
                      </div>

                      <div className="mt-3 text-xs text-slate-400">
                        Last Activity: {formatTimestamp(device.lastActivity)}
                      </div>

                      <div className="mt-3 flex gap-2">
                        <button
                          onClick={() => createIORequest(device.id, 'read', `Read from ${device.name}`, 1)}
                          className="flex-1 bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-xs transition-colors"
                        >
                          Test Read
                        </button>
                        <button
                          onClick={() => createIORequest(device.id, 'write', `Write to ${device.name}`, 1)}
                          className="flex-1 bg-green-600 hover:bg-green-700 px-3 py-1 rounded text-xs transition-colors"
                        >
                          Test Write
                        </button>
                        <button
                          onClick={() => removeDevice(device.id)}
                          className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-xs transition-colors"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selectedTab === 'io' && (
              <div className="space-y-6">
                {/* Create I/O Request */}
                <div className="bg-slate-700/30 p-4 rounded-lg">
                  <h3 className="text-lg font-semibold mb-4">Create I/O Request</h3>
                  <div className="grid md:grid-cols-5 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Device</label>
                      <select
                        value={ioRequest.deviceId}
                        onChange={(e) => setIoRequest({...ioRequest, deviceId: e.target.value})}
                        className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:ring-2 focus:ring-orange-500"
                      >
                        <option value="">Select device</option>
                        {devices.map((device) => (
                          <option key={device.id} value={device.id}>
                            {device.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Operation</label>
                      <select
                        value={ioRequest.operation}
                        onChange={(e) => setIoRequest({...ioRequest, operation: e.target.value as 'read' | 'write'})}
                        className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:ring-2 focus:ring-orange-500"
                      >
                        <option value="read">Read</option>
                        <option value="write">Write</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Data</label>
                      <input
                        type="text"
                        value={ioRequest.data}
                        onChange={(e) => setIoRequest({...ioRequest, data: e.target.value})}
                        placeholder="I/O data"
                        className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Priority</label>
                      <input
                        type="number"
                        value={ioRequest.priority}
                        onChange={(e) => setIoRequest({...ioRequest, priority: parseInt(e.target.value) || 0})}
                        min="0"
                        max="10"
                        className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                    <div className="flex items-end">
                      <button
                        onClick={handleCreateIORequest}
                        disabled={!ioRequest.deviceId || !ioRequest.data.trim()}
                        className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-slate-600 px-4 py-2 rounded-lg font-medium transition-colors"
                      >
                        Create Request
                      </button>
                    </div>
                  </div>
                </div>

                {/* I/O Queue */}
                <div className="bg-slate-700/30 rounded-lg overflow-hidden">
                  <div className="p-4 bg-slate-700/50 border-b border-slate-600">
                    <h3 className="text-lg font-semibold">I/O Request Queue ({ioQueue.length})</h3>
                  </div>
                  {ioQueue.length > 0 ? (
                    <table className="w-full text-sm">
                      <thead className="bg-slate-700/50">
                        <tr>
                          <th className="text-left p-3">Request ID</th>
                          <th className="text-left p-3">Device</th>
                          <th className="text-left p-3">Operation</th>
                          <th className="text-left p-3">Data</th>
                          <th className="text-left p-3">Priority</th>
                          <th className="text-left p-3">Status</th>
                          <th className="text-left p-3">Timestamp</th>
                        </tr>
                      </thead>
                      <tbody>
                        {ioQueue.map((request) => (
                          <tr key={request.id} className="border-b border-slate-700">
                            <td className="p-3 font-mono text-xs">{request.id}</td>
                            <td className="p-3">{devices.find(d => d.id === request.deviceId)?.name}</td>
                            <td className="p-3">
                              <span className={`px-2 py-1 rounded text-xs ${
                                request.operation === 'read' ? 'bg-blue-500/20 text-blue-400' : 'bg-green-500/20 text-green-400'
                              }`}>
                                {request.operation}
                              </span>
                            </td>
                            <td className="p-3 font-mono text-xs">{request.data}</td>
                            <td className="p-3 font-mono">{request.priority}</td>
                            <td className="p-3">
                              <span className={`px-2 py-1 rounded text-xs ${getRequestStatusColor(request.status)}`}>
                                {request.status}
                              </span>
                            </td>
                            <td className="p-3 text-xs">{formatTimestamp(request.timestamp)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : (
                    <div className="p-8 text-center text-slate-400">
                      No pending I/O requests
                    </div>
                  )}
                </div>

                {/* Completed Requests */}
                <div className="bg-slate-700/30 rounded-lg overflow-hidden">
                  <div className="p-4 bg-slate-700/50 border-b border-slate-600">
                    <h3 className="text-lg font-semibold">Recent Completed Requests</h3>
                  </div>
                  {completedRequests.length > 0 ? (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 p-4">
                      {completedRequests.slice(0, 6).map((request) => (
                        <div
                          key={request.id}
                          className={`p-3 rounded-lg border ${
                            request.status === 'completed'
                              ? 'bg-green-500/10 border-green-500/30'
                              : 'bg-red-500/10 border-red-500/30'
                          }`}
                        >
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-mono text-xs">{request.id}</span>
                            <span className={`px-2 py-1 rounded text-xs ${getRequestStatusColor(request.status)}`}>
                              {request.status}
                            </span>
                          </div>
                          <div className="text-sm">
                            <div>{devices.find(d => d.id === request.deviceId)?.name}</div>
                            <div className="text-slate-400 text-xs">
                              {request.operation} - {formatTimestamp(request.timestamp)}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-8 text-center text-slate-400">
                      No completed requests yet
                    </div>
                  )}
                </div>
              </div>
            )}

            {selectedTab === 'add' && (
              <div className="max-w-2xl mx-auto">
                <h3 className="text-lg font-semibold mb-6">Add New Device</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Device Name</label>
                    <input
                      type="text"
                      value={newDevice.name}
                      onChange={(e) => setNewDevice({...newDevice, name: e.target.value})}
                      placeholder="Enter device name"
                      className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Device Type</label>
                    <select
                      value={newDevice.type}
                      onChange={(e) => setNewDevice({...newDevice, type: e.target.value as any})}
                      className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:ring-2 focus:ring-orange-500"
                    >
                      <option value="storage">Storage</option>
                      <option value="network">Network</option>
                      <option value="input">Input</option>
                      <option value="display">Display</option>
                      <option value="audio">Audio</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Driver Name</label>
                    <input
                      type="text"
                      value={newDevice.driver}
                      onChange={(e) => setNewDevice({...newDevice, driver: e.target.value})}
                      placeholder="Enter driver name"
                      className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Throughput (MB/s)</label>
                    <input
                      type="number"
                      value={newDevice.throughput}
                      onChange={(e) => setNewDevice({...newDevice, throughput: parseInt(e.target.value) || 100})}
                      min="1"
                      max="10000"
                      className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                  <button
                    onClick={handleAddDevice}
                    disabled={!newDevice.name.trim() || !newDevice.driver.trim()}
                    className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-slate-600 px-4 py-3 rounded-lg font-medium transition-colors"
                  >
                    Add Device
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};