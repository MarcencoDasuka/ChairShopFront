import api from './api'
import type { LoginRequest, RegisterRequest, UserProfileDTO } from '../types/Auth'

export const login = (data: LoginRequest) =>
    api.post<{ payload: UserProfileDTO }>('/auth/login', data).then(r => r.data.payload)

export const register = (data: RegisterRequest) =>
    api.post<{ payload: UserProfileDTO }>('/auth/register', data).then(r => r.data.payload)