import { useEffect, useState } from 'react'
import { useAuthStore } from '../store/authStore'
import { useNavigate } from 'react-router-dom'

export default function Admin() {
    const { user, isAdmin } = useAuthStore()
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState('users')

    // Проверка прав доступа
    useEffect(() => {
        if (!user || !isAdmin()) {
            navigate('/')
        }
    }, [user, isAdmin, navigate])

    if (!user || !isAdmin()) {
        return <div className="text-center py-20">Доступ запрещен</div>
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-4xl font-bold mb-8">Панель администратора</h1>

            {/* Навигация по табам */}
            <div className="flex gap-4 mb-6 border-b">
                <button
                    className={`px-4 py-2 font-semibold ${
                        activeTab === 'users'
                            ? 'border-b-2 border-indigo-600 text-indigo-600'
                            : 'text-gray-600'
                    }`}
                    onClick={() => setActiveTab('users')}
                >
                    Пользователи
                </button>
                <button
                    className={`px-4 py-2 font-semibold ${
                        activeTab === 'products'
                            ? 'border-b-2 border-indigo-600 text-indigo-600'
                            : 'text-gray-600'
                    }`}
                    onClick={() => setActiveTab('products')}
                >
                    Товары
                </button>
                <button
                    className={`px-4 py-2 font-semibold ${
                        activeTab === 'orders'
                            ? 'border-b-2 border-indigo-600 text-indigo-600'
                            : 'text-gray-600'
                    }`}
                    onClick={() => setActiveTab('orders')}
                >
                    Заказы
                </button>
            </div>

            {/* Контент табов */}
            <div className="bg-white rounded-lg shadow-lg p-6">
                {activeTab === 'users' && (
                    <div>
                        <h2 className="text-2xl font-bold mb-4">Управление пользователями</h2>
                        <p>Здесь будет список пользователей и управление ими</p>
                    </div>
                )}

                {activeTab === 'products' && (
                    <div>
                        <h2 className="text-2xl font-bold mb-4">Управление товарами</h2>
                        <p>Здесь будет управление стульями (добавление, редактирование, удаление)</p>
                    </div>
                )}

                {activeTab === 'orders' && (
                    <div>
                        <h2 className="text-2xl font-bold mb-4">Управление заказами</h2>
                        <p>Здесь будут заказы пользователей</p>
                    </div>
                )}
            </div>
        </div>
    )
}