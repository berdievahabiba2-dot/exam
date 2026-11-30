
import { create } from "zustand";

type UIState = {
  sidebarOpen: boolean;
  modalOpen: boolean;
  issueId: string | null;

  toggleSidebar: () => void;
  openModal: () => void;
  closeModal: () => void;
  openIssue: (id: string) => void;
};

export const useUI = create<UIState>((set) => ({
  sidebarOpen: true,
  modalOpen: false,
  issueId: null,

  toggleSidebar: () =>
    set((state) => ({
      sidebarOpen: !state.sidebarOpen,
    })),

  openModal: () => set({ modalOpen: true }),

  closeModal: () => set({ modalOpen: false }),

  openIssue: (id) => set({ issueId: id }),
}));
