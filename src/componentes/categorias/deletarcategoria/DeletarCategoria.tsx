import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type Categoria from '../../../models/Categoria';
import { buscar, deletar } from '../../../services/Service';

function DeletarCategoria() {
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

    async function deletarCategoria() {
        try {
            await deletar(`/categorias/${id}`);
            alert('Categoria apagada com sucesso');
        } catch (error) {
            alert('Erro ao apagar a Categoria');
        }
        retornar();
    }

    function retornar() {
        navigate('/categorias');
    }

    return (
        <div className='container w-1/3 mx-auto my-8 flex flex-col justify-center'>
            <h1 className='text-4xl text-center my-4 text-blue-900 font-bold'>Deletar Categoria</h1>
            <p className='text-center font-semibold mb-4'>Você tem certeza de que deseja apagar a categoria a seguir?</p>
            <div className='border-2 border-blue-900 flex flex-col rounded-2xl overflow-hidden justify-between'>
                <header className='py-2 px-6 bg-blue-900 text-white font-bold text-2xl'>Categoria</header>
                <div className='p-4'>
                    <p className='text-xl h-full font-bold uppercase'>{categoria.nome}</p>
                    <p>{categoria.descricao}</p>
                </div>
                <div className="flex">
                    <button className='text-slate-100 bg-red-400 hover:bg-red-600 w-full py-2 font-bold' onClick={retornar}>Não</button>
                    <button className='w-full text-slate-100 bg-blue-900 hover:bg-blue-700 flex items-center justify-center font-bold' onClick={deletarCategoria}>Sim</button>
                </div>
            </div>
        </div>
    );
}
export default DeletarCategoria;