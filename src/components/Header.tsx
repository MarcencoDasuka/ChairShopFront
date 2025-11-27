import { Link } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

export default function Header() {
    const { user, logout, isAdmin } = useAuthStore()

    return (
        <header className="bg-indigo-600 text-white shadow-lg">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold">ChairShop</Link>
                <nav className="flex items-center gap-6">
                    <Link to="/" className="hover:underline">Главная</Link>
                    <Link to="/cart" className="hover:underline">Корзина</Link>

                    {/* ДОБАВИТЬ ССЫЛКУ НА АДМИНКУ */}
                    {isAdmin() && (
                        <Link to="/admin" className="hover:underline bg-yellow-500 text-black px-3 py-1 rounded">
                            Админка
                        </Link>
                    )}

                    {user ? (
                        <div className="flex items-center gap-4">
                            <span>Привет, {user.username}!</span>
                            <button onClick={logout} className="bg-red-500 px-4 py-2 rounded hover:bg-red-600">
                                Выйти
                            </button>
                        </div>
                    ) : (
                        <>
                            <Link to="/login" className="hover:underline">Войти</Link>
                            <Link to="/register" className="bg-white text-indigo-600 px-4 py-2 rounded hover:bg-gray-100">
                                Регистрация
                            </Link>
                        </>
                    )}
                </nav>
            </div>
        </header>
    )
}