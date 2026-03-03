import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div className='w-full bg-purple-800 text-white flex justify-center py-4'>
      <div className="container flex justify-between text-lg">
        <Link to='/home' className='text-2xl font-bold uppercase'>Farmalu</Link>

        <div className='flex gap-4'>
          <Link to='/home' className='hover:underline'>Início</Link>
          <Link to='/categorias' className='hover:underline'>Categorias</Link>
          <Link to='/cadastrarCategoria' className='hover:underline'>Nova Categoria</Link>
        </div>
      </div>
    </div>
  )
}

export default Navbar