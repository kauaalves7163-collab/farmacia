import { useEffect, useState } from 'react';
import { buscar } from '../../../services/Service';
import type Categoria from '../../../models/Categoria';
import CardCategoria from '../cardcategoria/CardCategoria';

function ListarCategorias() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);

  async function buscarCategorias() {
    try {
      await buscar('/categorias', setCategorias);
    } catch (error: any) {
      console.log('Erro ao buscar categorias', error);
    }
  }

  useEffect(() => {
    buscarCategorias();
  }, [categorias.length]);

  return (
    <>
      {categorias.length === 0 && <div className="flex justify-center text-blue-900 font-bold text-xl py-8">Carregando...</div>}
      <div className="flex justify-center w-full my-4">
        <div className="container flex flex-col">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categorias.map((categoria) => (
              <CardCategoria key={categoria.id} categoria={categoria} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
export default ListarCategorias;