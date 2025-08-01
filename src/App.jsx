import React from 'react';
import { CarrinhoProvider } from './context/CarrinhoContextUniformes';
import Routers from './routes/Routers'; 

function App() {
  return (
    <CarrinhoProvider>
      <Routers />
    </CarrinhoProvider>
  );
}

export default App;