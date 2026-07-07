import { useEffect, useState } from 'react';
import type { ChangeEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type Categoria from '../../../models/Categoria';
import { atualizar, buscar, cadastrar } from '../../../services/Service';

function FormCategoria() {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const [categoria, setCategoria] = useState<Categoria>({} as Categoria);

    async function buscarPorId(id: string) {
        try {
            await buscar(`/categorias/${id}`, setCategoria);
        } catch (error: any) {
            console.log(error);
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
            [e.target.name]: e.target.value
        });
    }

    async function gerarNovaCategoria(e: ChangeEvent<HTMLFormElement>) {
        e.preventDefault();
        if (id !== undefined) {
            try {
                await atualizar(`/categorias`, categoria, setCategoria);
                alert('Categoria atualizada com sucesso');
            } catch (error: any) {
                alert('Erro ao atualizar a Categoria');
            }
        } else {
            try {
                await cadastrar(`/categorias`, categoria, setCategoria);
                alert('Categoria cadastrada com sucesso');
            } catch (error: any) {
                alert('Erro ao cadastrar a Categoria');
            }
        }
        retornar();
    }

    function retornar() {
        navigate('/categorias');
    }

    return (
        <div className="container flex flex-col items-center justify-center mx-auto my-8">
            <h1 className="text-4xl text-center my-8 text-blue-900 font-bold">
                {id === undefined ? 'Cadastrar Categoria' : 'Editar Categoria'}
            </h1>
            <form className="w-1/2 flex flex-col gap-4" onSubmit={gerarNovaCategoria}>
                <div className="flex flex-col gap-2">
                    <label htmlFor="nome" className='text-blue-900 font-bold'>Nome da Categoria</label>
                    <input type="text" placeholder="Descreva o nome aqui" name="nome" className="border-2 border-blue-900 rounded p-2" value={categoria.nome || ''} onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)} required />
                </div>
                <div className="flex flex-col gap-2">
                    <label htmlFor="descricao" className='text-blue-900 font-bold'>Descrição da Categoria</label>
                    <input type="text" placeholder="Adicione a descrição" name="descricao" className="border-2 border-blue-900 rounded p-2" value={categoria.descricao || ''} onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)} required />
                </div>
                <button className="rounded text-slate-100 bg-blue-900 hover:bg-blue-700 w-1/2 py-2 mx-auto flex justify-center font-bold" type="submit">
                    {id === undefined ? 'Cadastrar' : 'Atualizar'}
                </button>
            </form>
        </div>
    );
}
export default FormCategoria;