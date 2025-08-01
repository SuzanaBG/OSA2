import React, { createContext, useState, useEffect } from 'react';
import { qtdDisponivel } from '../components/fetchUniformes';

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

const adicionarAoCarrinho = async (id_uniforme, id_estoque, quantidade) => {
  const itemExistente = carrinho.find(item => item.id_estoque === id_estoque);

  if (itemExistente) {
    const novaQuantidade = itemExistente.quantidade + quantidade;

    const estoque = await qtdDisponivel(id_estoque)
    const qtdEstoque = estoque.Qtd_estoque

    console.log(qtdEstoque)

    if (novaQuantidade > qtdEstoque) {
      alert("Você atingiu o limite máximo do estoque");
      return; 
    }

    setCarrinho(carrinho.map(item =>
      item.id_estoque === id_estoque
        ? { ...item, quantidade: novaQuantidade }
        : item
    ));
  } else {
    setCarrinho([...carrinho, { id_uniforme, id_estoque, quantidade }]);
  }
}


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