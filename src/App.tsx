import './App.css'
import Contador from './pages/contador/Contador'
import Home from './pages/home/Home'

function App() {

  return (
    <>
        <Home titulo='Componente Home' texto='Este é o texto do componente Home' />
        <Contador />
    </>
  )
}

export default App
