import { Routes, Route, Navigate } from 'react-router-dom'
import TelaInicialUniformes from '../pages/TelaInicialUniformes'
import { CarrinhoProvider } from '../context/CarrinhoContext'
import DetalhesProdutos from '../pages/DetalhesProdutos'

function Routers() {
  return (
    <CarrinhoProvider>
        <Routes>
          <Route path="/" element={<TelaInicialUniformes />} />
          <Route path="*" element={<Navigate to="/" />} />
          <Route path="/uniforme/:id_uniforme" element={<DetalhesProdutos />} />
        </Routes>
    </CarrinhoProvider>
  )
}

export default Routers