import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { register } from '../services/authApi'
import { useAuthStore } from '../store/authStore'

export default function Register() {
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')  // ←←←← НОВОЕ ПОЛЕ
    const { setUser } = useAuthStore()
    const navigate = useNavigate()

    const handleSubmit = async () => {
        if (password !== confirmPassword) {
            alert('Пароли не совпадают!')
            return
        }
        try {
            const user = await register({ username, email, password, confirmPassword })
            setUser(user)
            navigate('/')
        } catch {
            alert('Ошибка регистрации — проверьте данные')
        }
    }

    return (
        <div className="max-w-md mx-auto mt-20 bg-white p-10 rounded-xl shadow-xl">
            <h2 className="text-3xl font-bold text-center mb-8">Регистрация</h2>

            <input
                type="text"
                placeholder="Имя пользователя"
                value={username}
                onChange={e => setUsername(e.target.value)}
                className="w-full p-4 border rounded-lg mb-4"
            />
            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full p-4 border rounded-lg mb-4"
            />
            <input
                type="password"
                placeholder="Пароль"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full p-4 border rounded-lg mb-4"
            />
            <input
                type="password"
                placeholder="Подтвердите пароль"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                className="w-full p-4 border rounded-lg mb-6"
            />

            <button
                onClick={handleSubmit}
                className="w-full bg-indigo-600 text-white py-4 rounded-lg text-xl hover:bg-indigo-700"
            >
                Зарегистрироваться
            </button>

            <p className="text-center mt-6">
                Уже есть аккаунт? <Link to="/login" className="text-indigo-600 font-bold">Войти</Link>
            </p>
        </div>
    )
}