import { Link } from "react-router-dom";
import { Pill, ShoppingCart } from '@phosphor-icons/react';

function Navbar() {
    return (
        <div className='w-full flex justify-center py-4 bg-blue-900 text-white'>
            <div className="container flex justify-between text-lg mx-8 items-center">

                {/* Logo e Título */}
                <Link to='/home' className='text-2xl font-bold uppercase flex items-center gap-2'>
                    <Pill size={32} weight="bold" />
                    Farmácia
                </Link>

                {/* Menus de Navegação */}
                <div className='flex gap-4 items-center'>
                    <Link to='/categorias' className='hover:underline'>Categorias</Link>
                    <Link to='/cadastrar-categoria' className='hover:underline'>Cadastrar Categoria</Link>
                    <Link to='/produtos' className='hover:underline'>Produtos</Link>
                    <Link to='/cadastrar-produto' className='hover:underline'>Cadastrar Produto</Link>

                    {/* Ícone do Carrinho */}
                    <div className="ml-4 cursor-pointer hover:text-blue-300 transition-colors">
                        <ShoppingCart size={32} weight="regular" />
                    </div>


                </div>
            </div>
        </div>
    );
}

export default Navbar;