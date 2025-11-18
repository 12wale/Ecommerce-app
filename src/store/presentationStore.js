import { create } from 'zustand';

const usePresentationStore = create((set) => ({
  // Current era being displayed (0-4)
  currentEra: 0,
  
  // Era definitions
  eras: [
    {
      id: 0,
      name: 'Self-Strengthening Movement',
      period: '1860s-1890s',
      description: 'Early industrialization efforts with Western technology adoption',
      color: '#6B7280',
      cameraPosition: [0, 5, 15],
      guide: 'Li Hongzhang',
      guideQuote: 'China must learn from the West to strengthen itself.',
    },
    {
      id: 1,
      name: 'Republican Era',
      period: '1910s-1940s',
      description: 'Expansion of textile mills, railways, and light industry',
      color: '#8B5CF6',
      cameraPosition: [10, 8, 20],
      guide: 'Sun Yat-sen',
      guideQuote: 'Industry is the foundation of national strength.',
    },
    {
      id: 2,
      name: 'Great Leap Forward',
      period: '1958-1962',
      description: 'Rapid industrialization campaign focused on steel production',
      color: '#EF4444',
      cameraPosition: [-10, 6, 18],
      guide: 'Mao Zedong',
      guideQuote: 'Catch up with Britain in 15 years.',
    },
    {
      id: 3,
      name: 'Reform and Opening',
      period: '1978-2000s',
      description: 'Market reforms and Special Economic Zones transformation',
      color: '#3B82F6',
      cameraPosition: [15, 10, 25],
      guide: 'Deng Xiaoping',
      guideQuote: 'It doesn\'t matter if a cat is black or white, as long as it catches mice.',
    },
    {
      id: 4,
      name: 'Contemporary Era',
      period: '2000s-Present',
      description: 'High-tech manufacturing and global supply chain dominance',
      color: '#10B981',
      cameraPosition: [0, 12, 30],
      guide: 'Modern China',
      guideQuote: 'Made in China 2025: Innovation-driven development.',
    },
  ],
  
  // Active hotspot
  activeHotspot: null,
  
  // UI state
  showTimeline: true,
  showInfo: false,
  isTransitioning: false,
  
  // Audio state
  audioEnabled: true,
  audioVolume: 0.5,
  
  // VR mode
  vrMode: false,
  
  // Actions
  setCurrentEra: (era) => set({ currentEra: era, isTransitioning: true }),
  setActiveHotspot: (hotspot) => set({ activeHotspot: hotspot }),
  toggleTimeline: () => set((state) => ({ showTimeline: !state.showTimeline })),
  toggleInfo: () => set((state) => ({ showInfo: !state.showInfo })),
  setTransitioning: (value) => set({ isTransitioning: value }),
  toggleAudio: () => set((state) => ({ audioEnabled: !state.audioEnabled })),
  setAudioVolume: (volume) => set({ audioVolume: volume }),
  toggleVRMode: () => set((state) => ({ vrMode: !state.vrMode })),
  nextEra: () => set((state) => ({ 
    currentEra: Math.min(state.currentEra + 1, state.eras.length - 1),
    isTransitioning: true 
  })),
  previousEra: () => set((state) => ({ 
    currentEra: Math.max(state.currentEra - 1, 0),
    isTransitioning: true 
  })),
}));

export default usePresentationStore;
