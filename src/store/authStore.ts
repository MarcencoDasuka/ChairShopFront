import { create } from 'zustand'
import type { UserProfileDTO } from '../types/Auth'

interface AuthState {
    user: UserProfileDTO | null
    setUser: (user: UserProfileDTO) => void
    logout: () => void
    isAdmin: () => boolean
}

export const useAuthStore = create<AuthState>((set, get) => ({
    user: null,
    setUser: (user) => {
        localStorage.setItem('token', user.token)
        set({ user })
    },
    logout: () => {
        localStorage.removeItem('token')
        set({ user: null })
    },
    isAdmin: () => {
        const user = get().user
        return user?.roles?.some(role =>
            role === 'ADMIN' || role === 'SUPER_ADMIN'
        ) ?? false
    }
}))