import { Link } from 'react-router-dom';
import type Produto from '../../../models/Produto';

interface CardProdutoProps {
  produto: Produto;
}

function CardProduto({ produto }: CardProdutoProps) {
  return (
    <div className='border-2 border-blue-900 flex flex-col rounded-2xl overflow-hidden justify-between'>
      <header className='py-2 px-6 bg-blue-900 text-white font-bold text-2xl'>
        Produto
      </header>
      <div className='p-4 flex flex-col items-center'>
        {/* Usamos uma imagem padrão caso o produto não tenha foto */}
        <img src={produto.foto || 'https://ik.imagekit.io/d9mvewbju/defaut.jpg'} alt={produto.nome} className='h-40 w-40 object-cover rounded-full mb-4 border-2 border-blue-900' />
        <h4 className='text-lg font-semibold uppercase text-center'>{produto.nome}</h4>
        <p className='text-center my-2'>{produto.descricao}</p>
        <p className='text-xl font-bold text-blue-900'>R$ {produto.preco.toFixed(2)}</p>
        <div className='w-full mt-4 flex justify-between text-sm italic'>
            <p>Qtd: {produto.quantidade}</p>
            <p>Lab: {produto.laboratorio}</p>
        </div>
        <p className='text-sm font-bold text-blue-700 mt-2'>Categoria: {produto.categoria?.nome}</p>
      </div>
      <div className="flex">
        <Link to={`/editar-produto/${produto.id}`} className='w-full text-slate-100 bg-blue-400 hover:bg-blue-800 flex items-center justify-center py-2'>
          <button>Editar</button>
        </Link>
        <Link to={`/deletar-produto/${produto.id}`} className='text-slate-100 bg-red-400 hover:bg-red-700 w-full flex items-center justify-center'>
          <button>Deletar</button>
        </Link>
      </div>
    </div>
  );
}
export default CardProduto;