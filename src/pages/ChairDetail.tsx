import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getChairById } from '../services/chairApi'
import { useCartStore } from '../store/cartStore'
import { useAuthStore } from '../store/authStore'
import type { ChairDTO } from '../types/Chair'

export default function ChairDetail() {
    const { id } = useParams<{ id: string }>()
    const [chair, setChair] = useState<ChairDTO | null>(null)
    const { addItem } = useCartStore()
    const { user } = useAuthStore()

    useEffect(() => {
        if (id) {
            getChairById(Number(id)).then(setChair)
        }
    }, [id])

    const handleAddToCart = () => {
        if (user && chair) {
            addItem({ userId: user.id, chairId: chair.id, quantity: 1 })
            alert('Стул добавлен в корзину!')
        }
    }

    if (!chair) return <div className="text-center py-20">Загрузка...</div>

    return (
        <div className="container mx-auto px-4 py-8">
            <Link to="/" className="text-indigo-600 hover:underline mb-6 inline-block">← Назад</Link>

            <div className="grid md:grid-cols-2 gap-12">
                <img src={chair.imageUrl} alt={chair.name} className="w-full rounded-xl shadow-lg" />

                <div>
                    <h1 className="text-4xl font-bold mb-4">{chair.name}</h1>
                    <p className="text-2xl font-semibold text-indigo-600 mb-6">${chair.price}</p>

                    <div className="bg-gray-100 p-6 rounded-lg mb-6">
                        <p className="text-gray-700 mb-4 leading-relaxed">{chair.description}</p>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div><strong>Категория:</strong> {chair.category}</div>
                            <div><strong>Материал:</strong> {chair.material}</div>
                            <div><strong>На складе:</strong> {chair.stock} шт.</div>
                        </div>
                    </div>

                    {user ? (
                        <button
                            onClick={handleAddToCart}
                            disabled={chair.stock === 0}
                            className="w-full bg-indigo-600 text-white py-4 rounded-lg text-xl font-semibold hover:bg-indigo-700 disabled:bg-gray-400"
                        >
                            {chair.stock > 0 ? 'Добавить в корзину' : 'Нет в наличии'}
                        </button>
                    ) : (
                        <Link
                            to="/login"
                            className="block text-center w-full bg-indigo-600 text-white py-4 rounded-lg text-xl font-semibold hover:bg-indigo-700"
                        >
                            Войдите, чтобы купить
                        </Link>
                    )}
                </div>
            </div>
        </div>
    )
}