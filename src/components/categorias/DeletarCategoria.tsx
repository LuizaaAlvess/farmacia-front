import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import type Categoria from '../../models/Categoria'
import { buscar, deletar } from '../../services/Service'

export function DeletarCategoria() {
    const [categoria, setCategoria] = useState<Categoria>({} as Categoria)
    const navigate = useNavigate()
    const { id } = useParams<{ id: string }>()

    useEffect(() => {
        if (id !== undefined) { buscar(`/categorias/${id}`, setCategoria) }
    }, [id])

    async function excluirCategoria() {
        try {
            await deletar(`/categorias/${id}`)
            alert('Categoria apagada com sucesso!')
            navigate('/categorias')
        } catch (error) {
            alert('Erro ao apagar.')
        }
    }

    return (
        <div className='container w-1/3 mx-auto py-8'>
            <div className='border border-purple-200 flex flex-col rounded-2xl overflow-hidden shadow-xl bg-white'>
                <header className='py-2 px-6 bg-purple-600 text-white font-bold text-2xl'>Deletar Categoria</header>
                <div className="p-8 text-center text-2xl text-purple-800 font-bold">{categoria.nome}</div>
                <div className="flex">
                    <button className='text-white bg-red-500 hover:bg-red-700 w-full py-2 font-bold' onClick={() => navigate('/categorias')}>Não</button>
                    <button className='w-full text-white bg-purple-500 hover:bg-purple-800 py-2 font-bold' onClick={excluirCategoria}>Sim</button>
                </div>
            </div>
        </div>
    )
}