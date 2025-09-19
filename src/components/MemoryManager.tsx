import { useState } from 'react';
import { useMemoryManager } from '../hooks/useMemoryManager';

export const MemoryManager = () => {
  const {
    memoryBlocks,
    pageTable,
    totalMemory,
    allocateMemory,
    deallocateMemory,
    getMemoryUsage,
    handlePageFault,
    swapPage,
  } = useMemoryManager();

  const [selectedTab, setSelectedTab] = useState<'blocks' | 'pages'>('blocks');
  const [allocationSize, setAllocationSize] = useState(512);
  const [allocationType, setAllocationType] = useState<'heap' | 'stack' | 'code' | 'data'>('heap');

  const memoryUsage = getMemoryUsage();

  const getBlockColor = (block: any) => {
    if (!block.allocated) return 'bg-gray-600';
    switch (block.type) {
      case 'code': return 'bg-blue-500';
      case 'data': return 'bg-green-500';
      case 'heap': return 'bg-purple-500';
      case 'stack': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  const handleAllocate = () => {
    allocateMemory(allocationSize, Math.floor(Math.random() * 10) + 1, allocationType);
  };

  const handlePageFaultClick = () => {
    const randomPage = Math.floor(Math.random() * 64);
    handlePageFault(randomPage);
  };

  const handleSwapClick = () => {
    const presentPages = pageTable.filter(p => p.present);
    if (presentPages.length > 0) {
      const randomPage = presentPages[Math.floor(Math.random() * presentPages.length)];
      swapPage(randomPage.virtualPage);
    }
  };

  return (
    <div className="p-6 bg-gradient-to-br from-slate-900 to-slate-800 min-h-screen text-white">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Memory Management System
          </h1>
          <p className="text-lg text-slate-300">
            Explore virtual memory, paging, and memory allocation algorithms
          </p>
        </header>

        {/* Memory Overview Stats */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700">
            <div className="text-sm text-slate-400 mb-1">Total Memory</div>
            <div className="text-2xl font-bold">{(totalMemory / 1024).toFixed(1)} GB</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700">
            <div className="text-sm text-slate-400 mb-1">Used Memory</div>
            <div className="text-2xl font-bold text-red-400">{(memoryUsage.used / 1024).toFixed(1)} GB</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700">
            <div className="text-sm text-slate-400 mb-1">Free Memory</div>
            <div className="text-2xl font-bold text-green-400">{(memoryUsage.free / 1024).toFixed(1)} GB</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700">
            <div className="text-sm text-slate-400 mb-1">Utilization</div>
            <div className="text-2xl font-bold text-blue-400">{memoryUsage.utilization.toFixed(1)}%</div>
          </div>
        </div>

        {/* Memory Utilization Bar */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 mb-8">
          <h2 className="text-xl font-bold mb-4">Memory Utilization</h2>
          <div className="w-full bg-slate-700 rounded-full h-6 mb-4">
            <div
              className="bg-gradient-to-r from-purple-500 to-pink-500 h-6 rounded-full transition-all duration-1000 flex items-center justify-center text-xs font-medium"
              style={{ width: `${memoryUsage.utilization}%` }}
            >
              {memoryUsage.utilization > 10 && `${memoryUsage.utilization.toFixed(1)}%`}
            </div>
          </div>
          <div className="flex justify-between text-sm text-slate-400">
            <span>0 MB</span>
            <span>{(totalMemory / 1024).toFixed(0)} GB</span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700 mb-8">
          <div className="flex border-b border-slate-700">
            <button
              onClick={() => setSelectedTab('blocks')}
              className={`px-6 py-3 font-medium transition-colors ${
                selectedTab === 'blocks'
                  ? 'bg-purple-600 text-white border-b-2 border-purple-400'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Physical Memory Blocks
            </button>
            <button
              onClick={() => setSelectedTab('pages')}
              className={`px-6 py-3 font-medium transition-colors ${
                selectedTab === 'pages'
                  ? 'bg-purple-600 text-white border-b-2 border-purple-400'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Virtual Memory Pages
            </button>
          </div>

          <div className="p-6">
            {selectedTab === 'blocks' && (
              <div>
                <div className="grid lg:grid-cols-4 gap-6 mb-6">
                  {/* Allocation Controls */}
                  <div className="lg:col-span-1 space-y-4">
                    <h3 className="text-lg font-semibold mb-4">Memory Allocation</h3>
                    <div>
                      <label className="block text-sm font-medium mb-2">Size (KB)</label>
                      <input
                        type="number"
                        value={allocationSize}
                        onChange={(e) => setAllocationSize(parseInt(e.target.value) || 512)}
                        min="256"
                        max="2048"
                        step="256"
                        className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Type</label>
                      <select
                        value={allocationType}
                        onChange={(e) => setAllocationType(e.target.value as any)}
                        className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:ring-2 focus:ring-purple-500"
                      >
                        <option value="heap">Heap</option>
                        <option value="stack">Stack</option>
                        <option value="code">Code</option>
                        <option value="data">Data</option>
                      </select>
                    </div>
                    <button
                      onClick={handleAllocate}
                      className="w-full bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg font-medium transition-colors"
                    >
                      Allocate Memory
                    </button>

                    {/* Legend */}
                    <div className="space-y-2 pt-4 border-t border-slate-600">
                      <h4 className="font-medium">Memory Types</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-blue-500 rounded"></div>
                          <span>Code Segment</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-green-500 rounded"></div>
                          <span>Data Segment</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-purple-500 rounded"></div>
                          <span>Heap</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-orange-500 rounded"></div>
                          <span>Stack</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-gray-600 rounded"></div>
                          <span>Free</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Memory Blocks Visualization */}
                  <div className="lg:col-span-3">
                    <h3 className="text-lg font-semibold mb-4">Physical Memory Layout</h3>
                    <div className="grid grid-cols-8 gap-2">
                      {memoryBlocks.map((block) => (
                        <div
                          key={block.id}
                          className={`${getBlockColor(block)} p-3 rounded-lg cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg`}
                          onClick={() => block.allocated && deallocateMemory(block.id)}
                          title={`Block ${block.id}\nAddress: 0x${block.startAddress.toString(16)}\nSize: ${block.size}KB\n${block.allocated ? `Type: ${block.type}\nProcess: ${block.processId}` : 'Free'}`}
                        >
                          <div className="text-xs font-mono mb-1">
                            0x{block.startAddress.toString(16).padStart(4, '0')}
                          </div>
                          <div className="text-xs font-medium">
                            {block.allocated ? block.type?.toUpperCase() : 'FREE'}
                          </div>
                          <div className="text-xs opacity-75">
                            {block.size}KB
                          </div>
                          {block.allocated && (
                            <div className="text-xs mt-1 opacity-75">
                              PID: {block.processId}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-slate-400 mt-4">
                      Click on allocated blocks to free them
                    </p>
                  </div>
                </div>
              </div>
            )}

            {selectedTab === 'pages' && (
              <div>
                <div className="grid lg:grid-cols-4 gap-6">
                  {/* Page Controls */}
                  <div className="lg:col-span-1 space-y-4">
                    <h3 className="text-lg font-semibold mb-4">Page Management</h3>
                    <button
                      onClick={handlePageFaultClick}
                      className="w-full bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg font-medium transition-colors"
                    >
                      Simulate Page Fault
                    </button>
                    <button
                      onClick={handleSwapClick}
                      className="w-full bg-orange-600 hover:bg-orange-700 px-4 py-2 rounded-lg font-medium transition-colors"
                    >
                      Swap Page to Disk
                    </button>

                    {/* Page Stats */}
                    <div className="space-y-2 pt-4 border-t border-slate-600">
                      <h4 className="font-medium">Page Statistics</h4>
                      <div className="text-sm space-y-1">
                        <div className="flex justify-between">
                          <span>Present Pages:</span>
                          <span className="font-mono">{pageTable.filter(p => p.present).length}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Swapped Pages:</span>
                          <span className="font-mono">{pageTable.filter(p => !p.present).length}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Dirty Pages:</span>
                          <span className="font-mono">{pageTable.filter(p => p.dirty).length}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Accessed Pages:</span>
                          <span className="font-mono">{pageTable.filter(p => p.accessed).length}</span>
                        </div>
                      </div>
                    </div>

                    {/* Page Legend */}
                    <div className="space-y-2 pt-4 border-t border-slate-600">
                      <h4 className="font-medium">Page Status</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-green-500 rounded"></div>
                          <span>Present & Clean</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-yellow-500 rounded"></div>
                          <span>Present & Dirty</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-blue-500 rounded"></div>
                          <span>Recently Accessed</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-red-500 rounded"></div>
                          <span>Swapped Out</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Page Table Visualization */}
                  <div className="lg:col-span-3">
                    <h3 className="text-lg font-semibold mb-4">Virtual Memory Page Table</h3>
                    <div className="grid grid-cols-8 gap-2 max-h-96 overflow-y-auto">
                      {pageTable.slice(0, 32).map((page) => {
                        let bgColor = 'bg-red-500'; // Swapped out
                        if (page.present) {
                          if (page.dirty) {
                            bgColor = 'bg-yellow-500'; // Present & dirty
                          } else if (page.accessed) {
                            bgColor = 'bg-blue-500'; // Recently accessed
                          } else {
                            bgColor = 'bg-green-500'; // Present & clean
                          }
                        }

                        return (
                          <div
                            key={page.virtualPage}
                            className={`${bgColor} p-2 rounded-lg cursor-pointer transition-all duration-300 hover:scale-105`}
                            onClick={() => page.present ? swapPage(page.virtualPage) : handlePageFault(page.virtualPage)}
                            title={`Virtual Page: ${page.virtualPage}\nPhysical Page: ${page.physicalPage}\nPresent: ${page.present}\nDirty: ${page.dirty}\nAccessed: ${page.accessed}`}
                          >
                            <div className="text-xs font-mono text-center">
                              V:{page.virtualPage}
                            </div>
                            <div className="text-xs font-mono text-center">
                              P:{page.physicalPage}
                            </div>
                            <div className="flex justify-center space-x-1 mt-1">
                              {page.present && <div className="w-1 h-1 bg-white rounded-full" title="Present" />}
                              {page.dirty && <div className="w-1 h-1 bg-yellow-300 rounded-full" title="Dirty" />}
                              {page.accessed && <div className="w-1 h-1 bg-blue-300 rounded-full" title="Accessed" />}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <p className="text-sm text-slate-400 mt-4">
                      Click on pages to swap them in/out. Showing first 32 pages of 64 total.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};