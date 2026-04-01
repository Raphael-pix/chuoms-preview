import { create } from "zustand";

interface UIState {
  isMobileMenuOpen: boolean;
  activeTab: string;
  setMobileMenuOpen: (open: boolean) => void;
  setActiveTab: (tab: string) => void;
}

export const useUIStore = create<UIState>((set) => ({
  isMobileMenuOpen: false,
  activeTab: "discover",
  setMobileMenuOpen: (isMobileMenuOpen) => set({ isMobileMenuOpen }),
  setActiveTab: (activeTab) => set({ activeTab }),
}));
