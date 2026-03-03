import { Link } from 'react-router-dom';
import fotoHome from '../../assets/home.png'; 

function Home() {
    return (
        <div className="bg-gradient-to-b from-purple-300 to-purple-100 min-h-[80vh] flex items-center justify-center">
            <div className='container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-8 items-center'>
                
                <div className="flex flex-col gap-6 items-center md:items-start text-center md:text-left">
                    <h2 className='text-5xl md:text-7xl font-extrabold text-purple-900 leading-tight'>
                        Seja bem vindo!
                    </h2>
                    <p className='text-xl md:text-2xl text-purple-800 font-medium'>
                        Cuidando da sua saúde com carinho e tecnologia. Aqui você encontra tudo para o seu bem-estar.
                    </p>
                    
                    <div className="flex flex-wrap justify-center md:justify-start gap-4">
                        <Link 
                            to='/categorias' 
                            className='rounded-full bg-purple-600 text-white font-bold py-3 px-8 shadow-lg hover:bg-purple-700 hover:scale-105 transition-all duration-300'
                        >
                            Ver Categorias
                        </Link>
                        <Link 
                            to='/cadastrarCategoria' 
                            className='rounded-full border-2 border-purple-600 text-purple-600 font-bold py-3 px-8 hover:bg-purple-600 hover:text-white transition-all duration-300'
                        >
                            Cadastrar Nova
                        </Link>
                    </div>
                </div>

                <div className="flex justify-center items-center">
                    <img 
                        src={fotoHome} 
                        alt="Imagem Home" 
                        className='w-full max-w-md drop-shadow-2xl animate-pulse-slow' 
                        style={{ filter: 'drop-shadow(0 20px 30px rgba(107, 33, 168, 0.3))' }}
                    />
                </div>
                
            </div>
        </div>
    );
}

export default Home;