export interface ChairDTO {
    id: number
    name: string
    description: string
    category: string
    price: number
    stock: number
    type: string
    material: string
    imageUrl: string
    createdAt: string
}

export interface PaginationResponse<T> {
    content: T[]
    totalPages: number
    totalElements: number
    size: number
    number: number
}