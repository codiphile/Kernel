import { useState, useCallback, useEffect } from 'react';

export interface Process {
  id: number;
  name: string;
  status: 'running' | 'ready' | 'blocked' | 'terminated';
  priority: number;
  cpuTime: number;
  memoryUsage: number;
  parentId?: number;
}

export const useProcessManager = () => {
  const [processes, setProcesses] = useState<Process[]>([
    {
      id: 1,
      name: 'init',
      status: 'running',
      priority: 0,
      cpuTime: 0,
      memoryUsage: 2048,
    },
    {
      id: 2,
      name: 'kernel_thread',
      status: 'ready',
      priority: -20,
      cpuTime: 150,
      memoryUsage: 1024,
      parentId: 1,
    },
  ]);

  const [currentRunning, setCurrentRunning] = useState<number>(1);

  const createProcess = useCallback((name: string, priority: number = 0) => {
    const newProcess: Process = {
      id: Date.now(),
      name,
      status: 'ready',
      priority,
      cpuTime: 0,
      memoryUsage: Math.floor(Math.random() * 2048) + 512,
      parentId: currentRunning,
    };

    setProcesses(prev => [...prev, newProcess]);
    return newProcess.id;
  }, [currentRunning]);

  const killProcess = useCallback((id: number) => {
    setProcesses(prev =>
      prev.map(p =>
        p.id === id ? { ...p, status: 'terminated' as const } : p
      )
    );
  }, []);

  const scheduleNext = useCallback(() => {
    setProcesses(prev => {
      const readyProcesses = prev.filter(p => p.status === 'ready');
      if (readyProcesses.length === 0) return prev;

      const nextProcess = readyProcesses.reduce((highest, current) =>
        current.priority < highest.priority ? current : highest
      );

      const updated = prev.map(p => {
        if (p.id === currentRunning) {
          return { ...p, status: 'ready' as const };
        }
        if (p.id === nextProcess.id) {
          return { ...p, status: 'running' as const, cpuTime: p.cpuTime + 10 };
        }
        return p;
      });

      setCurrentRunning(nextProcess.id);
      return updated;
    });
  }, [currentRunning]);

  useEffect(() => {
    const interval = setInterval(scheduleNext, 2000);
    return () => clearInterval(interval);
  }, [scheduleNext]);

  return {
    processes,
    currentRunning,
    createProcess,
    killProcess,
    scheduleNext,
  };
};