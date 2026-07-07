import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Footer from './componentes/footer/Footer';
import Navbar from './componentes/navbar/Navbar';
import Home from './pages/home/Home';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      
      {/* Essa div garante que a página tenha um tamanho mínimo, empurrando o Footer para o final da tela */}
      <div className='min-h-[80vh]'>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
        </Routes>
      </div>

      <Footer />
    </BrowserRouter>
  );
}

export default App;