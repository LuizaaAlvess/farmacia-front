import { Link } from 'react-router-dom';
import type Categoria from '../../models/Categoria'; 

interface CardCategoriaProps {
    categoria: Categoria;
}

export function CardCategoria({ categoria }: CardCategoriaProps) {
    return (
        <div className='border-slate-200 border flex flex-col rounded-2xl overflow-hidden justify-between bg-white shadow-md'>
            <header className='py-2 px-6 bg-purple-800 text-white font-bold text-2xl uppercase'>
                Categoria
            </header>
            <div className='p-4'>
                <p className='text-xl font-semibold uppercase'>{categoria.nome}</p>
                <p className='text-sm text-gray-600'>{categoria.descricao}</p>
            </div>
            <div className="flex text-white font-bold">
                <Link to={`/editarCategoria/${categoria.id}`} className='w-full bg-teal-500 hover:bg-teal-700 flex items-center justify-center py-2'>
                    <span>Editar</span>
                </Link>
                <Link to={`/deletarCategoria/${categoria.id}`} className='w-full bg-red-500 hover:bg-red-700 flex items-center justify-center py-2'>
                    <span>Deletar</span>
                </Link>
            </div>
        </div>
    );
}