export interface UserProfileDTO {
    id: number
    username: string
    email: string
    token: string
    roles?: string[]
}

export interface LoginRequest {
    email: string
    password: string
}

export interface RegisterRequest {
    username: string
    email: string
    password: string
    confirmPassword: string
}