import { useEffect, useState } from 'react';
import { buscar } from '../../../services/Service';
import type Produto from '../../../models/Produto';
import CardProduto from '../cardproduto/CardProduto';

function ListarProdutos() {
  const [produtos, setProdutos] = useState<Produto[]>([]);

  async function buscarProdutos() {
    try {
      await buscar('/produtos', setProdutos);
    } catch (error: any) {
      console.log('Erro ao buscar produtos', error);
    }
  }

  useEffect(() => {
    buscarProdutos();
  }, [produtos.length]); // Isso garante que a lista atualize sempre que um novo produto for adicionado

  return (
    <>
      {produtos.length === 0 && (
        <div className="flex justify-center text-blue-900 font-bold text-xl py-8">
          Carregando ou nenhum produto cadastrado...
        </div>
      )}
      
      <div className="flex justify-center w-full my-4">
        <div className="container flex flex-col">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {produtos.map((produto) => (
              <CardProduto key={produto.id} produto={produto} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
export default ListarProdutos;