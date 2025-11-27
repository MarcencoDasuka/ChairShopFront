import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getAllChairs } from '../services/chairApi'
import type { ChairDTO } from '../types/Chair'

export default function Home() {
    const [chairs, setChairs] = useState<ChairDTO[]>([])
    const [page, setPage] = useState(0)
    const [totalPages, setTotalPages] = useState(1)

    useEffect(() => {
        getAllChairs(page, 6).then(data => {
            setChairs(data.content)
            setTotalPages(data.totalPages)
        })
    }, [page])

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-4xl font-bold text-center mb-10">Лучшие стулья для вашего дома</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {chairs.map(chair => (
                    <Link
                        key={chair.id}
                        to={`/chair/${chair.id}`}
                        className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-2"
                    >
                        <img src={chair.imageUrl} alt={chair.name} className="w-full h-64 object-cover" />
                        <div className="p-6">
                            <h3 className="text-xl font-semibold mb-2">{chair.name}</h3>
                            <p className="text-gray-600 mb-3">{chair.category} • {chair.material}</p>
                            <div className="flex justify-between items-center">
                                <span className="text-3xl font-bold text-indigo-600">${chair.price}</span>
                                {chair.stock > 0 ? (
                                    <span className="text-green-600 font-medium">В наличии</span>
                                ) : (
                                    <span className="text-red-600">Нет в наличии</span>
                                )}
                            </div>
                        </div>
                    </Link>
                ))}
            </div>

            <div className="flex justify-center gap-4 mt-10">
                <button
                    onClick={() => setPage(p => Math.max(0, p - 1))}
                    disabled={page === 0}
                    className="px-6 py-3 bg-indigo-600 text-white rounded disabled:bg-gray-400"
                >
                    Назад
                </button>
                <span className="text-lg self-center">Страница {page + 1} из {totalPages}</span>
                <button
                    onClick={() => setPage(p => p + 1)}
                    disabled={page + 1 >= totalPages}
                    className="px-6 py-3 bg-indigo-600 text-white rounded disabled:bg-gray-400"
                >
                    Вперед
                </button>
            </div>
        </div>
    )
}