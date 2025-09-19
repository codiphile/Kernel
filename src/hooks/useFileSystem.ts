import { useState, useCallback } from 'react';

export interface FileNode {
  id: string;
  name: string;
  type: 'file' | 'directory';
  size: number;
  permissions: string;
  owner: string;
  created: Date;
  modified: Date;
  parentId?: string;
  content?: string;
}

export interface DiskBlock {
  blockNumber: number;
  allocated: boolean;
  fileId?: string;
  data?: string;
}

export const useFileSystem = () => {
  const [fileSystem, setFileSystem] = useState<FileNode[]>([
    {
      id: 'root',
      name: '/',
      type: 'directory',
      size: 0,
      permissions: 'drwxr-xr-x',
      owner: 'root',
      created: new Date('2024-01-01'),
      modified: new Date(),
    },
    {
      id: 'bin',
      name: 'bin',
      type: 'directory',
      size: 0,
      permissions: 'drwxr-xr-x',
      owner: 'root',
      created: new Date('2024-01-01'),
      modified: new Date(),
      parentId: 'root',
    },
    {
      id: 'home',
      name: 'home',
      type: 'directory',
      size: 0,
      permissions: 'drwxr-xr-x',
      owner: 'root',
      created: new Date('2024-01-01'),
      modified: new Date(),
      parentId: 'root',
    },
    {
      id: 'user_dir',
      name: 'user',
      type: 'directory',
      size: 0,
      permissions: 'drwxr-xr-x',
      owner: 'user',
      created: new Date('2024-01-15'),
      modified: new Date(),
      parentId: 'home',
    },
    {
      id: 'document_txt',
      name: 'document.txt',
      type: 'file',
      size: 1024,
      permissions: '-rw-r--r--',
      owner: 'user',
      created: new Date('2024-02-01'),
      modified: new Date(),
      parentId: 'user_dir',
      content: 'This is a sample document file.',
    },
  ]);

  const [diskBlocks, setDiskBlocks] = useState<DiskBlock[]>(() => {
    const blocks: DiskBlock[] = [];
    for (let i = 0; i < 100; i++) {
      blocks.push({
        blockNumber: i,
        allocated: i < 10,
        fileId: i < 5 ? 'document_txt' : undefined,
        data: i < 5 ? `Block ${i} data` : undefined,
      });
    }
    return blocks;
  });

  const [currentDirectory, setCurrentDirectory] = useState('root');

  const createFile = useCallback((name: string, type: 'file' | 'directory', content?: string) => {
    const newFile: FileNode = {
      id: `${name}_${Date.now()}`,
      name,
      type,
      size: type === 'file' ? (content?.length || 0) : 0,
      permissions: type === 'directory' ? 'drwxr-xr-x' : '-rw-r--r--',
      owner: 'user',
      created: new Date(),
      modified: new Date(),
      parentId: currentDirectory,
      content,
    };

    setFileSystem(prev => [...prev, newFile]);

    if (type === 'file' && content) {
      const blocksNeeded = Math.ceil((content.length || 0) / 512);
      setDiskBlocks(prev => {
        const freeBlocks = prev.filter(block => !block.allocated).slice(0, blocksNeeded);
        return prev.map(block => {
          const isTargetBlock = freeBlocks.some(fb => fb.blockNumber === block.blockNumber);
          return isTargetBlock
            ? { ...block, allocated: true, fileId: newFile.id, data: content }
            : block;
        });
      });
    }

    return newFile.id;
  }, [currentDirectory]);

  const deleteFile = useCallback((fileId: string) => {
    setFileSystem(prev => prev.filter(file => file.id !== fileId));
    setDiskBlocks(prev =>
      prev.map(block =>
        block.fileId === fileId
          ? { ...block, allocated: false, fileId: undefined, data: undefined }
          : block
      )
    );
  }, []);

  const moveToDirectory = useCallback((directoryId: string) => {
    const directory = fileSystem.find(file => file.id === directoryId && file.type === 'directory');
    if (directory) {
      setCurrentDirectory(directoryId);
    }
  }, [fileSystem]);

  const getCurrentDirectoryContents = useCallback(() => {
    return fileSystem.filter(file => file.parentId === currentDirectory);
  }, [fileSystem, currentDirectory]);

  const getDirectoryPath = useCallback((directoryId: string): string => {
    if (directoryId === 'root') return '/';

    const directory = fileSystem.find(file => file.id === directoryId);
    if (!directory || !directory.parentId) return '/';

    const parentPath = getDirectoryPath(directory.parentId);
    return parentPath === '/' ? `/${directory.name}` : `${parentPath}/${directory.name}`;
  }, [fileSystem]);

  const searchFiles = useCallback((query: string) => {
    return fileSystem.filter(file =>
      file.name.toLowerCase().includes(query.toLowerCase()) ||
      (file.content && file.content.toLowerCase().includes(query.toLowerCase()))
    );
  }, [fileSystem]);

  const getDiskUsage = useCallback(() => {
    const allocatedBlocks = diskBlocks.filter(block => block.allocated);
    return {
      used: allocatedBlocks.length,
      total: diskBlocks.length,
      utilization: (allocatedBlocks.length / diskBlocks.length) * 100,
    };
  }, [diskBlocks]);

  return {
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
  };
};