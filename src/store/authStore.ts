import create from 'zustand';

interface AuthState {
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  login: async (username, password) => {
    // Simulate authentication
    setTimeout(() => {
      set({ isAuthenticated: true });
    }, 1000);
  },
  logout: () => set({ isAuthenticated: false })
}));