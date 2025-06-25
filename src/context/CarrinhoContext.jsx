import React, { createContext, useState, useEffect } from 'react';

export const CarrinhoContext = createContext();

export const CarrinhoProvider = ({ children }) => {
  const [carrinho, setCarrinho] = useState([]);

  useEffect(() => {
    const carrinhoSalvo = localStorage.getItem('carrinho');
    if (carrinhoSalvo) {
      setCarrinho(JSON.parse(carrinhoSalvo));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
  }, [carrinho]);

const adicionarAoCarrinho = (id_uniforme, id_estoque, quantidade) => {
  const itemExistente = carrinho.find(item => item.id_estoque === id_estoque);

  if (itemExistente) {
    // Atualiza quantidade se já existir
    setCarrinho(carrinho.map(item =>
      item.id_estoque === id_estoque
        ? { ...item, quantidade: item.quantidade + quantidade }
        : item
    ));
  } else {
    // Adiciona novo item ao carrinho
    setCarrinho([...carrinho, { id_uniforme, id_estoque, quantidade }]);
  }
};


const removerDoCarrinho = (id_estoque) => {
  setCarrinho(carrinho.filter(item => item.id_estoque !== id_estoque));
};


  const limparCarrinho = () => {
    setCarrinho([]);
    localStorage.removeItem('carrinho');
  };

  const removerQuantidadeDoCarrinho = (id_estoque, quantidadeRemover = 1) => {
  setCarrinho(carrinho.map(item => {
    if (item.id_estoque === id_estoque) {
      const novaQuantidade = item.quantidade - quantidadeRemover;
      return novaQuantidade > 0
        ? { ...item, quantidade: novaQuantidade }
        : null;
    }
    return item;
  }).filter(Boolean)); // Remove nulls
};

  return (
    <CarrinhoContext.Provider value={{
      carrinho,
      adicionarAoCarrinho,
      removerDoCarrinho,
      removerQuantidadeDoCarrinho,
      limparCarrinho
    }}>
      {children}
    </CarrinhoContext.Provider>
  );
};
