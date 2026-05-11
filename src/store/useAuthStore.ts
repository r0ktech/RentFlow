import { create } from 'zustand';
import { User, Role } from '../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
  setRole: (role: Role) => void;
}

// Default mock landlord
const mockLandlord: User = {
  id: 'usr_123',
  name: 'Chinedu Okeke',
  email: 'chinedu@rentflow.demo',
  role: 'LANDLORD',
  avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
};

// Start with landlord logged in for demo purposes
export const useAuthStore = create<AuthState>((set) => ({
  user: mockLandlord,
  isAuthenticated: true,
  login: (user) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
  setRole: (role) => set((state) => ({
    user: state.user ? { ...state.user, role } : null
  })),
}));
