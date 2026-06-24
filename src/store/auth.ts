'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface AuthUser {
  name: string;
  email: string;
  tier: 'Insider' | 'Connoisseur' | 'Maison Privée';
  points: number;
}

interface AuthState {
  user: AuthUser | null;
  login: (email: string, name?: string) => void;
  register: (name: string, email: string) => void;
  logout: () => void;
}

/**
 * Lightweight demo authentication (client-only, persisted). In production this
 * is the seam where a real provider (NextAuth / Auth.js) would plug in — the
 * UI and routing stay identical.
 */
export const useAuth = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      login: (email, name) =>
        set({
          user: {
            email,
            name: name ?? email.split('@')[0].replace(/\b\w/g, (c) => c.toUpperCase()),
            tier: 'Connoisseur',
            points: 2480,
          },
        }),
      register: (name, email) =>
        set({ user: { name, email, tier: 'Insider', points: 150 } }),
      logout: () => set({ user: null }),
    }),
    { name: 'winoun-auth' },
  ),
);
