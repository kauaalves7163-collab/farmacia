import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Footer from './componentes/footer/Footer';
import Navbar from './componentes/navbar/Navbar';
import Home from './pages/home/Home';
import ListarCategorias from './componentes/categorias/listarcategorias/ListarCategorias';
import FormCategoria from './componentes/categorias/formcategoria/FormCategoria';
import DeletarCategoria from './componentes/categorias/deletarcategoria/DeletarCategoria';
import FormProduto from './componentes/produtos/formproduto/FormProduto';
import DeletarProduto from './componentes/produtos/deletarproduto/DeletarProduto';
import ListarProdutos from './componentes/produtos/listaprodutos/Listaprodutos';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className='min-h-[80vh]'>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/categorias" element={<ListarCategorias />} />
          <Route path="/cadastrar-categoria" element={<FormCategoria />} />
          <Route path="/editar-categoria/:id" element={<FormCategoria />} />
          <Route path="/deletar-categoria/:id" element={<DeletarCategoria />} />
          <Route path="/cadastrar-produto" element={<FormProduto />} />
          <Route path="/editar-produto/:id" element={<FormProduto />} />
          <Route path="/deletar-produto/:id" element={<DeletarProduto />} />
          <Route path="/produtos" element={<ListarProdutos />} />
        </Routes>
      </div>
      <Footer />
    </BrowserRouter>
  );
}
export default App;