import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import CadastroProduto from './components/CadastroProduto'
import CadastroPessoa from './components/CadastroPessoa'
import CadastroNotas from './components/CadastroNotas'
import CadastroCurso from './components/CadastroCurso'
import CadastroAluno from './components/CadastroAluno'
import './index.css'

function App() {
  return (
    <div>
      <CadastroProduto />
      <CadastroPessoa />
      <CadastroNotas />
      <CadastroCurso />
      <CadastroAluno />
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)