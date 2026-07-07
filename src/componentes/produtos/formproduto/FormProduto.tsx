import { useEffect, useState } from 'react';
import type { ChangeEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import type Produto from '../../../models/Produto';
import type Categoria from '../../../models/Categoria';
import { atualizar, buscar, cadastrar } from '../../../services/Service';

function FormProduto() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [categoria, setCategoria] = useState<Categoria>({ id: 0, nome: '', descricao: '' });
  const [produto, setProduto] = useState<Produto>({} as Produto);

  async function buscarProdutoPorId(id: string) {
    await buscar(`/produtos/${id}`, setProduto);
  }

  async function buscarCategorias() {
    await buscar('/categorias', setCategorias);
  }

  useEffect(() => {
    buscarCategorias();
  }, []);

  useEffect(() => {
    if (id !== undefined) {
      buscarProdutoPorId(id);
    }
  }, [id]);

  function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
    setProduto({
      ...produto,
      [e.target.name]: e.target.value,
      categoria: categoria,
    });
  }

  function retornar() {
    navigate('/produtos');
  }

  async function gerarNovoProduto(e: ChangeEvent<HTMLFormElement>) {
    e.preventDefault();

    const produtoFinal = {
      ...produto,
      quantidade: Number(produto.quantidade),
      preco: Number(produto.preco),
      categoria: categoria
    };

    if (id !== undefined) {
      try {
        await atualizar(`/produtos`, produtoFinal, setProduto);
        alert('Produto atualizado com sucesso');
      } catch (error: any) {
        alert('Erro ao atualizar o Produto');
      }
    } else {
      try {
        await cadastrar(`/produtos`, produtoFinal, setProduto);
        alert('Produto cadastrado com sucesso');
      } catch (error: any) {
        alert('Erro ao cadastrar o Produto');
      }
    }
    retornar();
  }

  const carregandoCategoria = categoria.descricao === '';

  return (
    <div className="container flex flex-col mx-auto items-center">
      <h1 className="text-4xl text-center my-8 text-blue-900 font-bold">
        {id !== undefined ? 'Editar Produto' : 'Cadastrar Produto'}
      </h1>

      <form className="flex flex-col w-1/2 gap-4" onSubmit={gerarNovoProduto}>
        <div className="flex flex-col gap-2">
          <label htmlFor="nome">Nome do Produto</label>
          <input value={produto.nome || ''} onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)} type="text" placeholder="Nome" name="nome" required className="border-2 border-blue-900 rounded p-2" />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="descricao">Descrição</label>
          <input value={produto.descricao || ''} onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)} type="text" placeholder="Descrição" name="descricao" required className="border-2 border-blue-900 rounded p-2" />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="laboratorio">Laboratório</label>
          <input value={produto.laboratorio || ''} onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)} type="text" placeholder="Laboratório" name="laboratorio" required className="border-2 border-blue-900 rounded p-2" />
        </div>
        <div className="flex gap-4">
            <div className="flex flex-col gap-2 w-1/2">
            <label htmlFor="quantidade">Quantidade</label>
            <input value={produto.quantidade || ''} onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)} type="number" placeholder="Quantidade" name="quantidade" required className="border-2 border-blue-900 rounded p-2" />
            </div>
            <div className="flex flex-col gap-2 w-1/2">
            <label htmlFor="preco">Preço (R$)</label>
            <input value={produto.preco || ''} onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)} type="number" step="0.01" placeholder="Preço" name="preco" required className="border-2 border-blue-900 rounded p-2" />
            </div>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="foto">Foto (URL)</label>
          <input value={produto.foto || ''} onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)} type="text" placeholder="URL da foto" name="foto" className="border-2 border-blue-900 rounded p-2" />
        </div>
        <div className="flex flex-col gap-2">
          <p>Categoria do Produto</p>
          <select name="id" id="categoria" className='border p-2 border-blue-900 rounded' onChange={(e) => buscar(`/categorias/${e.target.value}`, setCategoria)} >
            <option value="" selected disabled>Selecione uma Categoria</option>
            {categorias.map((categoria) => (
              <option key={categoria.id} value={categoria.id}>{categoria.nome}</option>
            ))}
          </select>
        </div>
        <button disabled={carregandoCategoria} type='submit' className='rounded disabled:bg-slate-200 bg-blue-900 hover:bg-blue-700 text-white font-bold w-1/2 mx-auto py-2 flex justify-center'>
          {carregandoCategoria ? <span>Carregando...</span> : id !== undefined ? 'Editar' : 'Cadastrar'}
        </button>
      </form>
    </div>
  );
}
export default FormProduto;