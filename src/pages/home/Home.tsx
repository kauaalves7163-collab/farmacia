import { Link } from 'react-router-dom';

function Home() {
  return (
    <>
      <div className="bg-blue-900 flex justify-center">
        <div className='container grid grid-cols-2 text-white min-h-[80vh]'>
          <div className="flex flex-col gap-4 items-center justify-center py-4">
            <h2 className='text-5xl font-bold'>
              Sua Saúde em 1º Lugar!
            </h2>
            <p className='text-xl'>
              Medicamentos e cosméticos com o melhor preço
            </p>

            <div className="flex justify-around gap-4 mt-4">
              <Link to='/categorias' className='rounded text-white border-white border-solid border-2 py-2 px-4 hover:bg-white hover:text-blue-900 transition-all font-bold'>
                Ver Categorias
              </Link>
            </div>
          </div>

          <div className="flex justify-center items-center">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiwLxZkEMVls0fdzV2Uv8cWHI1D_lcUAkoLujyCRSO1g&s=10" 
              alt="Imagem Página Home Farmácia"
              className='w-2/3'
            />
          </div>
        </div>
      </div>
    </>
  )
}

export default Home;