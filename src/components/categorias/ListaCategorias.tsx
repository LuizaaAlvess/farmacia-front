import { useEffect, useState } from 'react';
import { buscar } from '../../services/Service';
import type Categoria from '../../models/Categoria';
import { CardCategoria } from './CardCategoria'; 
import { Circles } from 'react-loader-spinner';

export default function ListaCategorias() {
    const [categorias, setCategorias] = useState<Categoria[]>([]);

    async function buscarCategorias() {
        try {
            await buscar('/categorias', setCategorias);
        } catch (error: any) {
            alert('Erro ao buscar categorias');
        }
    }

    useEffect(() => {
        buscarCategorias();
    }, [categorias.length]);

    return (
        <div className="flex justify-center w-full my-8 px-4">
            <div className="container flex flex-col">
                {categorias.length === 0 && (
                    <div className="flex justify-center">
                        <Circles color="#6b21a8" />
                    </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categorias.map((categoria) => (
                        <CardCategoria key={categoria.id} categoria={categoria} />
                    ))}
                </div>
            </div>
        </div>
    );
}