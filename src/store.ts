// src/store.ts - CREATE THIS NEW FILE
import { create } from 'zustand'

interface ThreatState {
  alerts: number
  threats: string[]
  addAlert: () => void
  clearThreats: () => void
}

export const useThreatStore = create<ThreatState>((set) => ({
  alerts: 47,
  threats: ['DDoS Attack', 'SQL Injection', 'XSS Detected'],
  addAlert: () => set((state) => ({ alerts: state.alerts + 1 })),
  clearThreats: () => set({ threats: [] })
}))
