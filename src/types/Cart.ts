// src/types/Cart.ts
export interface CartItemDTO {
    id: number
    name: string
    brand: string
    type: string
    price: number
    description: string
    imageUrl: string
    quantity: number
}

export interface ShoppingCartDTO {
    id: number
    items: CartItemDTO[]
}

export interface AddToCartRequest {
    userId: number
    chairId: number
    quantity: number
}