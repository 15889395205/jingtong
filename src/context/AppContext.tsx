import React, { createContext, useContext, useState, useCallback } from 'react';

export interface CalculationRecord {
  id: string;
  expression: string;
  result: string;
  type: 'basic' | 'scientific';
  timestamp: number;
  note?: string;
}

interface AppContextType {
  records: CalculationRecord[];
  addRecord: (record: Omit<CalculationRecord, 'id' | 'timestamp'>) => void;
  deleteRecord: (id: string) => void;
  clearRecords: () => void;
  searchRecords: (query: string) => CalculationRecord[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [records, setRecords] = useState<CalculationRecord[]>(() => {
    const saved = localStorage.getItem('calculationRecords');
    return saved ? JSON.parse(saved) : [];
  });

  const addRecord = useCallback((record: Omit<CalculationRecord, 'id' | 'timestamp'>) => {
    const newRecord: CalculationRecord = {
      ...record,
      id: Date.now().toString(),
      timestamp: Date.now(),
    };
    setRecords(prev => {
      const updated = [newRecord, ...prev].slice(0, 100);
      localStorage.setItem('calculationRecords', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const deleteRecord = useCallback((id: string) => {
    setRecords(prev => {
      const updated = prev.filter(r => r.id !== id);
      localStorage.setItem('calculationRecords', JSON.stringify(updated));
      return updated;
    });
  }, []);

  const clearRecords = useCallback(() => {
    setRecords([]);
    localStorage.removeItem('calculationRecords');
  }, []);

  const searchRecords = useCallback((query: string) => {
    const lowerQuery = query.toLowerCase();
    return records.filter(r => 
      r.expression.toLowerCase().includes(lowerQuery) ||
      r.result.toLowerCase().includes(lowerQuery) ||
      r.note?.toLowerCase().includes(lowerQuery)
    );
  }, [records]);

  return (
    <AppContext.Provider value={{ records, addRecord, deleteRecord, clearRecords, searchRecords }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}