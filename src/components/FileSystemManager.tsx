import { useState } from 'react';
import { useFileSystem } from '../hooks/useFileSystem';

export const FileSystemManager = () => {
  const {
    fileSystem,
    diskBlocks,
    currentDirectory,
    createFile,
    deleteFile,
    moveToDirectory,
    getCurrentDirectoryContents,
    getDirectoryPath,
    searchFiles,
    getDiskUsage,
  } = useFileSystem();

  const [selectedTab, setSelectedTab] = useState<'explorer' | 'disk' | 'search'>('explorer');
  const [newFileName, setNewFileName] = useState('');
  const [newFileType, setNewFileType] = useState<'file' | 'directory'>('file');
  const [newFileContent, setNewFileContent] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const currentContents = getCurrentDirectoryContents();
  const currentPath = getDirectoryPath(currentDirectory);
  const searchResults = searchQuery ? searchFiles(searchQuery) : [];
  const diskUsage = getDiskUsage();

  const handleCreateFile = () => {
    if (newFileName.trim()) {
      createFile(newFileName.trim(), newFileType, newFileContent.trim() || undefined);
      setNewFileName('');
      setNewFileContent('');
    }
  };

  const formatFileSize = (size: number) => {
    if (size < 1024) return `${size} B`;
    if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
    return `${(size / (1024 * 1024)).toFixed(1)} MB`;
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getFileIcon = (file: any) => {
    if (file.type === 'directory') return '📁';
    const ext = file.name.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'txt': return '📄';
      case 'js': case 'ts': return '📝';
      case 'json': return '📋';
      case 'md': return '📖';
      case 'jpg': case 'png': case 'gif': return '🖼️';
      default: return '📄';
    }
  };

  const navigateUp = () => {
    const currentFile = fileSystem.find(f => f.id === currentDirectory);
    if (currentFile?.parentId) {
      moveToDirectory(currentFile.parentId);
    }
  };

  return (
    <div className="p-6 bg-gradient-to-br from-slate-900 to-slate-800 min-h-screen text-white">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
            File System Manager
          </h1>
          <p className="text-lg text-slate-300">
            Explore file operations, directory structures, and disk management
          </p>
        </header>

        {/* Disk Usage Overview */}
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700">
            <div className="text-sm text-slate-400 mb-1">Total Blocks</div>
            <div className="text-2xl font-bold">{diskUsage.total}</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700">
            <div className="text-sm text-slate-400 mb-1">Used Blocks</div>
            <div className="text-2xl font-bold text-red-400">{diskUsage.used}</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700">
            <div className="text-sm text-slate-400 mb-1">Disk Utilization</div>
            <div className="text-2xl font-bold text-blue-400">{diskUsage.utilization.toFixed(1)}%</div>
          </div>
        </div>

        {/* Disk Usage Bar */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700 mb-8">
          <h2 className="text-xl font-bold mb-4">Disk Space Utilization</h2>
          <div className="w-full bg-slate-700 rounded-full h-6">
            <div
              className="bg-gradient-to-r from-green-500 to-blue-500 h-6 rounded-full transition-all duration-1000 flex items-center justify-center text-xs font-medium"
              style={{ width: `${diskUsage.utilization}%` }}
            >
              {diskUsage.utilization > 10 && `${diskUsage.utilization.toFixed(1)}%`}
            </div>
          </div>
          <div className="flex justify-between text-sm text-slate-400 mt-2">
            <span>{diskUsage.used} blocks used</span>
            <span>{diskUsage.total - diskUsage.used} blocks free</span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700 mb-8">
          <div className="flex border-b border-slate-700">
            <button
              onClick={() => setSelectedTab('explorer')}
              className={`px-6 py-3 font-medium transition-colors ${
                selectedTab === 'explorer'
                  ? 'bg-green-600 text-white border-b-2 border-green-400'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              📁 File Explorer
            </button>
            <button
              onClick={() => setSelectedTab('disk')}
              className={`px-6 py-3 font-medium transition-colors ${
                selectedTab === 'disk'
                  ? 'bg-green-600 text-white border-b-2 border-green-400'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              💾 Disk Blocks
            </button>
            <button
              onClick={() => setSelectedTab('search')}
              className={`px-6 py-3 font-medium transition-colors ${
                selectedTab === 'search'
                  ? 'bg-green-600 text-white border-b-2 border-green-400'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              🔍 Search
            </button>
          </div>

          <div className="p-6">
            {selectedTab === 'explorer' && (
              <div className="grid lg:grid-cols-4 gap-6">
                {/* File Operations */}
                <div className="lg:col-span-1 space-y-4">
                  <h3 className="text-lg font-semibold mb-4">Create New</h3>
                  <div>
                    <label className="block text-sm font-medium mb-2">Name</label>
                    <input
                      type="text"
                      value={newFileName}
                      onChange={(e) => setNewFileName(e.target.value)}
                      placeholder="Enter name"
                      className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Type</label>
                    <select
                      value={newFileType}
                      onChange={(e) => setNewFileType(e.target.value as 'file' | 'directory')}
                      className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:ring-2 focus:ring-green-500"
                    >
                      <option value="file">File</option>
                      <option value="directory">Directory</option>
                    </select>
                  </div>
                  {newFileType === 'file' && (
                    <div>
                      <label className="block text-sm font-medium mb-2">Content</label>
                      <textarea
                        value={newFileContent}
                        onChange={(e) => setNewFileContent(e.target.value)}
                        placeholder="File content..."
                        rows={3}
                        className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                  )}
                  <button
                    onClick={handleCreateFile}
                    disabled={!newFileName.trim()}
                    className="w-full bg-green-600 hover:bg-green-700 disabled:bg-slate-600 px-4 py-2 rounded-lg font-medium transition-colors"
                  >
                    Create {newFileType}
                  </button>
                </div>

                {/* File Explorer */}
                <div className="lg:col-span-3">
                  {/* Current Path */}
                  <div className="flex items-center gap-2 mb-4 p-3 bg-slate-700/50 rounded-lg">
                    <button
                      onClick={navigateUp}
                      disabled={currentDirectory === 'root'}
                      className="px-3 py-1 bg-slate-600 hover:bg-slate-500 disabled:opacity-50 disabled:cursor-not-allowed rounded text-sm transition-colors"
                    >
                      ⬆️ Up
                    </button>
                    <span className="font-mono text-green-400">{currentPath}</span>
                  </div>

                  {/* Directory Contents */}
                  <div className="bg-slate-700/30 rounded-lg overflow-hidden">
                    <table className="w-full text-sm">
                      <thead className="bg-slate-700/50">
                        <tr>
                          <th className="text-left p-3">Name</th>
                          <th className="text-left p-3">Type</th>
                          <th className="text-left p-3">Size</th>
                          <th className="text-left p-3">Permissions</th>
                          <th className="text-left p-3">Modified</th>
                          <th className="text-left p-3">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {currentContents.map((file) => (
                          <tr
                            key={file.id}
                            className="border-b border-slate-700 hover:bg-slate-700/30 transition-colors"
                          >
                            <td className="p-3">
                              <div
                                className="flex items-center gap-2 cursor-pointer"
                                onClick={() => file.type === 'directory' && moveToDirectory(file.id)}
                              >
                                <span className="text-lg">{getFileIcon(file)}</span>
                                <span className={file.type === 'directory' ? 'text-blue-400 hover:underline' : ''}>
                                  {file.name}
                                </span>
                              </div>
                            </td>
                            <td className="p-3">
                              <span className={`px-2 py-1 rounded text-xs ${
                                file.type === 'directory'
                                  ? 'bg-blue-500/20 text-blue-400'
                                  : 'bg-green-500/20 text-green-400'
                              }`}>
                                {file.type}
                              </span>
                            </td>
                            <td className="p-3 font-mono">{formatFileSize(file.size)}</td>
                            <td className="p-3 font-mono text-slate-400">{file.permissions}</td>
                            <td className="p-3 text-slate-400 text-xs">{formatDate(file.modified)}</td>
                            <td className="p-3">
                              <button
                                onClick={() => deleteFile(file.id)}
                                className="bg-red-600 hover:bg-red-700 px-2 py-1 rounded text-xs transition-colors"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                        {currentContents.length === 0 && (
                          <tr>
                            <td colSpan={6} className="p-8 text-center text-slate-400">
                              Directory is empty
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {selectedTab === 'disk' && (
              <div>
                <h3 className="text-lg font-semibold mb-4">Disk Block Allocation Map</h3>
                <div className="grid grid-cols-10 gap-2 mb-4">
                  {diskBlocks.slice(0, 50).map((block) => (
                    <div
                      key={block.blockNumber}
                      className={`p-2 rounded-lg text-center cursor-pointer transition-all duration-300 hover:scale-105 ${
                        block.allocated
                          ? 'bg-red-500 text-white'
                          : 'bg-green-500 text-white'
                      }`}
                      title={`Block ${block.blockNumber}\nStatus: ${block.allocated ? 'Allocated' : 'Free'}\n${block.fileId ? `File: ${block.fileId}` : ''}`}
                    >
                      <div className="text-xs font-mono">{block.blockNumber}</div>
                      <div className="text-xs">{block.allocated ? '●' : '○'}</div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded"></div>
                    <span>Free Block</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded"></div>
                    <span>Allocated Block</span>
                  </div>
                </div>

                <p className="text-slate-400 text-sm mt-4">
                  Showing first 50 blocks of {diskBlocks.length} total. Hover for details.
                </p>
              </div>
            )}

            {selectedTab === 'search' && (
              <div>
                <div className="mb-6">
                  <h3 className="text-lg font-semibold mb-4">Search Files</h3>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search files and content..."
                    className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg focus:ring-2 focus:ring-green-500 text-lg"
                  />
                </div>

                {searchQuery && (
                  <div className="bg-slate-700/30 rounded-lg overflow-hidden">
                    <div className="p-4 bg-slate-700/50 border-b border-slate-600">
                      <h4 className="font-medium">Search Results ({searchResults.length})</h4>
                    </div>
                    {searchResults.length > 0 ? (
                      <table className="w-full text-sm">
                        <thead className="bg-slate-700/50">
                          <tr>
                            <th className="text-left p-3">Name</th>
                            <th className="text-left p-3">Path</th>
                            <th className="text-left p-3">Type</th>
                            <th className="text-left p-3">Size</th>
                            <th className="text-left p-3">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {searchResults.map((file) => (
                            <tr
                              key={file.id}
                              className="border-b border-slate-700 hover:bg-slate-700/30 transition-colors"
                            >
                              <td className="p-3">
                                <div className="flex items-center gap-2">
                                  <span className="text-lg">{getFileIcon(file)}</span>
                                  <span>{file.name}</span>
                                </div>
                              </td>
                              <td className="p-3 font-mono text-slate-400">
                                {file.parentId ? getDirectoryPath(file.parentId) : '/'}
                              </td>
                              <td className="p-3">
                                <span className={`px-2 py-1 rounded text-xs ${
                                  file.type === 'directory'
                                    ? 'bg-blue-500/20 text-blue-400'
                                    : 'bg-green-500/20 text-green-400'
                                }`}>
                                  {file.type}
                                </span>
                              </td>
                              <td className="p-3 font-mono">{formatFileSize(file.size)}</td>
                              <td className="p-3">
                                <button
                                  onClick={() => file.parentId && moveToDirectory(file.parentId)}
                                  className="bg-blue-600 hover:bg-blue-700 px-2 py-1 rounded text-xs mr-2 transition-colors"
                                >
                                  Go to
                                </button>
                                <button
                                  onClick={() => deleteFile(file.id)}
                                  className="bg-red-600 hover:bg-red-700 px-2 py-1 rounded text-xs transition-colors"
                                >
                                  Delete
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      <div className="p-8 text-center text-slate-400">
                        No files found matching "{searchQuery}"
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};