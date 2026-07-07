import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type Produto from '../../../models/Produto';
import { buscar, deletar } from '../../../services/Service';

function DeletarProduto() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [produto, setProduto] = useState<Produto>({} as Produto);

  async function buscarPorId(id: string) {
    try {
      await buscar(`/produtos/${id}`, setProduto);
    } catch (error: any) {
      console.log(error);
    }
  }

  useEffect(() => {
    if (id !== undefined) {
      buscarPorId(id);
    }
  }, [id]);

  async function apagarProduto() {
    try {
      await deletar(`/produtos/${id}`);
      alert('Produto apagado com sucesso');
    } catch (error) {
      alert('Erro ao apagar o Produto');
    }
    retornar();
  }

  function retornar() {
    navigate('/produtos');
  }

  return (
    <div className='container w-1/3 mx-auto my-8 flex flex-col justify-center'>
      <h1 className='text-4xl text-center my-4 text-blue-900 font-bold'>Deletar Produto</h1>
      <p className='text-center font-semibold mb-4'>Você tem certeza de que deseja apagar o produto a seguir?</p>
      <div className='border-2 border-blue-900 flex flex-col rounded-2xl overflow-hidden justify-between'>
        <header className='py-2 px-6 bg-blue-900 text-white font-bold text-2xl'>Produto</header>
        <div className='p-4'>
          <p className='text-xl h-full font-bold uppercase'>{produto.nome}</p>
          <p>{produto.descricao}</p>
        </div>
        <div className="flex">
          <button className='text-slate-100 bg-red-400 hover:bg-red-600 w-full py-2 font-bold' onClick={retornar}>Não</button>
          <button className='w-full text-slate-100 bg-blue-900 hover:bg-blue-700 flex items-center justify-center font-bold' onClick={apagarProduto}>Sim</button>
        </div>
      </div>
    </div>
  );
}
export default DeletarProduto;