import { useEffect } from 'react'
import { useAuthStore } from '../store/authStore'
import { useCartStore } from '../store/cartStore'
import { Link } from 'react-router-dom'

export default function Cart() {
    const { user } = useAuthStore()
    const { cart, loadCart, clear } = useCartStore()

    useEffect(() => {
        if (user) {
            loadCart(user.id)
            console.log('Загружаю корзину для userId:', user.id) // ←←← ДОБАВИЛ ЛОГ
        }
    }, [user])

    if (!user) {
        return (
            <div className="text-center py-20">
                <h2 className="text-3xl mb-4">Войдите, чтобы увидеть корзину</h2>
                <Link to="/login" className="text-indigo-600 text-xl">→ Войти</Link>
            </div>
        )
    }

    console.log('Текущая корзина:', cart) // ←←← ДОБАВИЛ ЛОГ

    if (!cart || cart.items.length === 0) {
        return <div className="text-center py-20 text-3xl">Корзина пуста</div>
    }

    const total = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-4xl font-bold mb-8">Ваша корзина</h1>

            <div className="bg-white rounded-xl shadow-lg p-6">
                {cart.items.map(item => (
                    <div key={item.id} className="flex gap-6 py-6 border-b last:border-0">
                        <img src={item.imageUrl} alt={item.name} className="w-32 h-32 object-cover rounded" />
                        <div className="flex-1">
                            <h3 className="text-xl font-semibold">{item.name}</h3>
                            <p className="text-gray-600">Цена: ${item.price}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-lg">× {item.quantity}</p>
                            <p className="text-2xl font-bold text-indigo-600">${item.price * item.quantity}</p>
                        </div>
                    </div>
                ))}

                <div className="mt-8 text-right">
                    <div className="text-3xl font-bold mb-6">Итого: ${total.toFixed(2)}</div>
                    <button className="bg-green-600 text-white px-12 py-4 rounded-lg text-xl hover:bg-green-700 mr-4">
                        Оформить заказ
                    </button>
                    <button onClick={() => clear(user.id)} className="bg-red-600 text-white px-8 py-4 rounded-lg hover:bg-red-700">
                        Очистить корзину
                    </button>
                </div>
            </div>
        </div>
    )
}