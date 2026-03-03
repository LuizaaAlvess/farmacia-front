import { Link } from 'react-router-dom';

function Footer() {
    let data = new Date().getFullYear();

    return (
        <div className="flex justify-center bg-purple-800 text-white">
            <div className="container flex flex-col items-center py-4">
                <p className='text-xl font-bold'>Farmalu | Andreza &copy; {data}</p>
                <p className='text-lg'>Acesse nossas redes sociais</p>
                <div className='flex gap-2'>
                </div>
                <div className="mt-4">
                    <Link to='/home' className='border-white border-2 rounded px-4 py-1 hover:bg-white hover:text-purple-800 transition-all font-bold'>
                        Voltar ao Início
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default Footer;