import api from './api'
import type {  AddToCartRequest } from '../types/Cart'

export const getCart = (userId: number) =>
    api.get(`/cart/${userId}`).then(r => r.data)

export const addToCart = (data: AddToCartRequest) =>
    api.post('/cart/add', data).then(r => r.data)

export const clearCart = (userId: number) =>
    api.delete(`/cart/${userId}`)