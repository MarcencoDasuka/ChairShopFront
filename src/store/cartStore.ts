import { create } from 'zustand'
import type { ShoppingCartDTO, AddToCartRequest } from '../types/Cart'
import { getCart, addToCart, clearCart } from '../services/cartApi'



interface CartState {
    cart: ShoppingCartDTO | null
    loadCart: (userId: number) => Promise<void>
    addItem: (req: AddToCartRequest) => Promise<void>
    clear: (userId: number) => Promise<void>
}

export const useCartStore = create<CartState>((set) => ({
    cart: null,

    loadCart: async (userId) => {
        try {
            const response = await getCart(userId)
            set({ cart: response.payload })
            console.log('Корзина загружена:', response.payload)
        } catch (err) {
            console.error('Ошибка загрузки корзины:', err)
            set({
                cart: {
                    id: -1,
                    items: [],
                } as ShoppingCartDTO,
            })
        }
    },

    addItem: async (req) => {
        try {
            const response = await addToCart(req)
            set({ cart: response.payload })
        } catch (err) {
            console.error('Ошибка добавления в корзину:', err)
        }
    },

    clear: async (userId) => {
        try {
            await clearCart(userId)
            set({
                cart: {
                    id: -1,
                    items: [],
                } as ShoppingCartDTO,
            })
        } catch (err) {
            console.error('Ошибка очистки корзины:', err)
        }
    },
}))