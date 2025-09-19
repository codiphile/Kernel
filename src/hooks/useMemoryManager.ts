import { useState, useCallback, useEffect } from 'react';

export interface MemoryBlock {
  id: string;
  startAddress: number;
  size: number;
  allocated: boolean;
  processId?: number;
  type: 'heap' | 'stack' | 'code' | 'data';
}

export interface PageTableEntry {
  virtualPage: number;
  physicalPage: number;
  present: boolean;
  dirty: boolean;
  accessed: boolean;
}

export const useMemoryManager = () => {
  const [totalMemory] = useState(8192); // 8GB simulation
  const [memoryBlocks, setMemoryBlocks] = useState<MemoryBlock[]>(() => {
    const blocks: MemoryBlock[] = [];
    for (let i = 0; i < 16; i++) {
      blocks.push({
        id: `block_${i}`,
        startAddress: i * 512,
        size: 512,
        allocated: i < 4, // First 4 blocks allocated
        processId: i < 4 ? Math.floor(i / 2) + 1 : undefined,
        type: i % 4 === 0 ? 'code' : i % 4 === 1 ? 'data' : i % 4 === 2 ? 'heap' : 'stack',
      });
    }
    return blocks;
  });

  const [pageTable, setPageTable] = useState<PageTableEntry[]>(() => {
    const table: PageTableEntry[] = [];
    for (let i = 0; i < 64; i++) {
      table.push({
        virtualPage: i,
        physicalPage: Math.floor(Math.random() * 32),
        present: Math.random() > 0.3,
        dirty: Math.random() > 0.7,
        accessed: Math.random() > 0.5,
      });
    }
    return table;
  });

  const allocateMemory = useCallback((size: number, processId: number, type: MemoryBlock['type']) => {
    setMemoryBlocks(prev => {
      const freeBlocks = prev.filter(block => !block.allocated && block.size >= size);
      if (freeBlocks.length === 0) return prev;

      const targetBlock = freeBlocks[0];
      return prev.map(block =>
        block.id === targetBlock.id
          ? { ...block, allocated: true, processId, type }
          : block
      );
    });
  }, []);

  const deallocateMemory = useCallback((blockId: string) => {
    setMemoryBlocks(prev =>
      prev.map(block =>
        block.id === blockId
          ? { ...block, allocated: false, processId: undefined }
          : block
      )
    );
  }, []);

  const getMemoryUsage = useCallback(() => {
    const allocated = memoryBlocks.filter(block => block.allocated);
    const totalAllocated = allocated.reduce((sum, block) => sum + block.size, 0);
    return {
      used: totalAllocated,
      free: totalMemory - totalAllocated,
      utilization: (totalAllocated / totalMemory) * 100,
    };
  }, [memoryBlocks, totalMemory]);

  const handlePageFault = useCallback((virtualPage: number) => {
    setPageTable(prev =>
      prev.map(entry =>
        entry.virtualPage === virtualPage
          ? { ...entry, present: true, accessed: true, physicalPage: Math.floor(Math.random() * 32) }
          : entry
      )
    );
  }, []);

  const swapPage = useCallback((virtualPage: number) => {
    setPageTable(prev =>
      prev.map(entry =>
        entry.virtualPage === virtualPage
          ? { ...entry, present: false, dirty: false }
          : entry
      )
    );
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const randomPage = Math.floor(Math.random() * 64);
      setPageTable(prev =>
        prev.map((entry, index) =>
          index === randomPage
            ? { ...entry, accessed: !entry.accessed }
            : entry
        )
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return {
    memoryBlocks,
    pageTable,
    totalMemory,
    allocateMemory,
    deallocateMemory,
    getMemoryUsage,
    handlePageFault,
    swapPage,
  };
};