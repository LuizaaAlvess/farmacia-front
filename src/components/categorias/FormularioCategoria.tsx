import { useEffect, useState, type ChangeEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type Categoria from "../../models/Categoria"; 
import { atualizar, buscar, cadastrar } from "../../services/Service";

function FormularioCategoria() {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();

    const [categoria, setCategoria] = useState<Categoria>({ 
        id: 0, 
        nome: '', 
        descricao: '' 
    });

    async function buscarPorId(id: string) {
        try {
            await buscar(`/categorias/${id}`, setCategoria);
        } catch (error) {
            alert('Erro ao localizar categoria.');
        }
    }

    useEffect(() => {
        if (id !== undefined) {
            buscarPorId(id);
        }
    }, [id]);

    function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
        setCategoria({
            ...categoria,
            [e.target.name]: e.target.value,
        });
    }

    async function salvarCategoria(e: any) {
        e.preventDefault();

        try {
            if (id !== undefined) {
                await atualizar(`/categorias`, categoria, setCategoria);
                alert('Categoria atualizada!');
            } else {
                const { id, ...dadosNovos } = categoria;
                await cadastrar(`/categorias`, dadosNovos, setCategoria);
                alert('Categoria cadastrada com sucesso!');
            }
            navigate('/categorias');
        } catch (error) {
            alert('Erro ao salvar. Verifique se o seu Backend está ligado!');
        }
    }

    return (
        <div className="container flex flex-col mx-auto items-center min-h-[70vh]">
            <h1 className="text-4xl text-center my-8 text-purple-800 font-bold uppercase">
                {id !== undefined ? 'Editar Categoria' : 'Nova Categoria'}
            </h1>

            <form className="flex flex-col w-1/2 gap-4 bg-white p-8 rounded-2xl shadow-lg border border-purple-100" 
                  onSubmit={salvarCategoria}>
                <div className="flex flex-col gap-1">
                    <label className="font-bold text-purple-700">Nome</label>
                    <input type="text" name="nome" required className="border-2 p-2 rounded-lg"
                        value={categoria.nome} onChange={atualizarEstado} />
                </div>
                <div className="flex flex-col gap-1">
                    <label className="font-bold text-purple-700">Descrição</label>
                    <input type="text" name="descricao" required className="border-2 p-2 rounded-lg"
                        value={categoria.descricao} onChange={atualizarEstado} />
                </div>
                <button type='submit' className='bg-purple-600 text-white font-bold py-3 rounded-lg hover:bg-purple-800 transition mt-4'>
                    {id !== undefined ? 'Salvar Alterações' : 'Cadastrar'}
                </button>
            </form>
        </div>
    );
}

export default FormularioCategoria;