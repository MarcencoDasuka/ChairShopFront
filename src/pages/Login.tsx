import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { login } from '../services/authApi'
import { useAuthStore } from '../store/authStore'

export default function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const { setUser } = useAuthStore()
    const navigate = useNavigate()

    const handleSubmit = async () => {
        try {
            const user = await login({ email, password })
            setUser(user)
            navigate('/')
        } catch {
            alert('Неверный логин или пароль')
        }
    }

    return (
        <div className="max-w-md mx-auto mt-20 bg-white p-10 rounded-xl shadow-xl">
            <h2 className="text-3xl font-bold text-center mb-8">Вход</h2>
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
                onKeyDown={e => e.key === 'Enter' && handleSubmit()}
                className="w-full p-4 border rounded-lg mb-6"
            />
            <button
                onClick={handleSubmit}
                className="w-full bg-indigo-600 text-white py-4 rounded-lg text-xl hover:bg-indigo-700"
            >
                Войти
            </button>
            <p className="text-center mt-6">
                Нет аккаунта? <Link to="/register" className="text-indigo-600 font-bold">Зарегистрироваться</Link>
            </p>
        </div>
    )
}