import { useState, useCallback, useEffect } from 'react';

export interface Device {
  id: string;
  name: string;
  type: 'storage' | 'network' | 'input' | 'display' | 'audio';
  status: 'connected' | 'disconnected' | 'error' | 'busy';
  driver: string;
  interrupts: number;
  throughput: number;
  lastActivity: Date;
}

export interface IORequest {
  id: string;
  deviceId: string;
  operation: 'read' | 'write';
  data: string;
  priority: number;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  timestamp: Date;
}

export const useDeviceManager = () => {
  const [devices, setDevices] = useState<Device[]>([
    {
      id: 'hdd_0',
      name: 'Primary Hard Drive',
      type: 'storage',
      status: 'connected',
      driver: 'SATA Driver v3.2',
      interrupts: 0,
      throughput: 120,
      lastActivity: new Date(),
    },
    {
      id: 'eth_0',
      name: 'Ethernet Adapter',
      type: 'network',
      status: 'connected',
      driver: 'Intel e1000 Driver',
      interrupts: 0,
      throughput: 1000,
      lastActivity: new Date(),
    },
    {
      id: 'kbd_0',
      name: 'USB Keyboard',
      type: 'input',
      status: 'connected',
      driver: 'USB HID Driver',
      interrupts: 0,
      throughput: 0,
      lastActivity: new Date(),
    },
    {
      id: 'gpu_0',
      name: 'Graphics Card',
      type: 'display',
      status: 'connected',
      driver: 'NVIDIA Driver v545.29',
      interrupts: 0,
      throughput: 8000,
      lastActivity: new Date(),
    },
  ]);

  const [ioQueue, setIoQueue] = useState<IORequest[]>([]);
  const [completedRequests, setCompletedRequests] = useState<IORequest[]>([]);

  const addDevice = useCallback((device: Omit<Device, 'id' | 'interrupts' | 'lastActivity'>) => {
    const newDevice: Device = {
      ...device,
      id: `${device.type}_${Date.now()}`,
      interrupts: 0,
      lastActivity: new Date(),
    };

    setDevices(prev => [...prev, newDevice]);
    return newDevice.id;
  }, []);

  const removeDevice = useCallback((deviceId: string) => {
    setDevices(prev => prev.filter(device => device.id !== deviceId));
    setIoQueue(prev => prev.filter(request => request.deviceId !== deviceId));
  }, []);

  const createIORequest = useCallback((deviceId: string, operation: 'read' | 'write', data: string, priority: number = 0) => {
    const request: IORequest = {
      id: `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      deviceId,
      operation,
      data,
      priority,
      status: 'pending',
      timestamp: new Date(),
    };

    setIoQueue(prev => [...prev, request].sort((a, b) => b.priority - a.priority));
    return request.id;
  }, []);

  const processIOQueue = useCallback(() => {
    setIoQueue(prev => {
      if (prev.length === 0) return prev;

      const [currentRequest, ...remaining] = prev;

      setDevices(prevDevices =>
        prevDevices.map(device =>
          device.id === currentRequest.deviceId
            ? {
                ...device,
                status: 'busy' as const,
                interrupts: device.interrupts + 1,
                lastActivity: new Date(),
              }
            : device
        )
      );

      setTimeout(() => {
        const completedRequest: IORequest = {
          ...currentRequest,
          status: Math.random() > 0.1 ? 'completed' : 'failed',
        };

        setCompletedRequests(prevCompleted => [completedRequest, ...prevCompleted.slice(0, 9)]);

        setDevices(prevDevices =>
          prevDevices.map(device =>
            device.id === currentRequest.deviceId
              ? { ...device, status: 'connected' as const }
              : device
          )
        );
      }, 1000 + Math.random() * 2000);

      return remaining;
    });
  }, []);

  const simulateDeviceActivity = useCallback(() => {
    const randomDevice = devices[Math.floor(Math.random() * devices.length)];
    if (randomDevice) {
      const operations: Array<'read' | 'write'> = ['read', 'write'];
      const operation = operations[Math.floor(Math.random() * operations.length)];
      const data = operation === 'write'
        ? `Data_${Math.random().toString(36).substr(2, 8)}`
        : `Reading from ${randomDevice.name}`;

      createIORequest(randomDevice.id, operation, data, Math.floor(Math.random() * 5));
    }
  }, [devices, createIORequest]);

  const getDeviceStats = useCallback(() => {
    const deviceTypes = devices.reduce((acc, device) => {
      acc[device.type] = (acc[device.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const totalInterrupts = devices.reduce((sum, device) => sum + device.interrupts, 0);
    const connectedDevices = devices.filter(device => device.status === 'connected').length;

    return {
      total: devices.length,
      connected: connectedDevices,
      byType: deviceTypes,
      totalInterrupts,
      queueLength: ioQueue.length,
    };
  }, [devices, ioQueue]);

  useEffect(() => {
    const processInterval = setInterval(processIOQueue, 1500);
    return () => clearInterval(processInterval);
  }, [processIOQueue]);

  useEffect(() => {
    const activityInterval = setInterval(simulateDeviceActivity, 3000);
    return () => clearInterval(activityInterval);
  }, [simulateDeviceActivity]);

  return {
    devices,
    ioQueue,
    completedRequests,
    addDevice,
    removeDevice,
    createIORequest,
    simulateDeviceActivity,
    getDeviceStats,
  };
};