import React, { useContext } from 'react';
import { CarrinhoContext } from '../context/CarrinhoContext';
import { useNavigate } from 'react-router-dom';
import '../styles/BarraCarrinho.css';

export default function BarraCarrinho({ produtos }) {
const { carrinho, adicionarAoCarrinho, removerDoCarrinho, removerQuantidadeDoCarrinho } = useContext(CarrinhoContext);
  const navigate = useNavigate();

  const itensNoCarrinho = carrinho.filter(item => item.quantidade > 0);

  const total = itensNoCarrinho.reduce((acc, item) => {
    const produto = produtos.find(p => p.id_uniforme === item.id_uniforme);
    return acc + (produto ? produto.Preço * item.quantidade : 0);
  }, 0);

  if (itensNoCarrinho.length === 0) {
    return null;
  }

  return (
    <div className="barra-carrinho">
      <div className="itens">
        {itensNoCarrinho.map((item, index) => {
          const produto = produtos.find(p => p.id_uniforme === item.id_uniforme);
          if (!produto) return null;

          return (
            <div key={index} className="item-carrinho">
              <img src={produto.Img} alt={produto.Nome} className="img-produto"/>
              <div className="info">
                <p>{produto.Nome}</p>
                <p>R${produto.Preço},00</p>
              </div>
              <button onClick={() => removerQuantidadeDoCarrinho(item.id_estoque, 1)}>➖</button>
              <span>{item.quantidade}</span>
              <button onClick={() => adicionarAoCarrinho(item.id_uniforme, item.id_estoque, 1)}>➕</button>
              <button onClick={() => removerDoCarrinho(item.id_estoque)}>🗑️</button>
            </div>
          );
        })}
      </div>

      <div className="resumo">
        <p>Total: <strong>R$ {total},00</strong></p>
        <div className="botoes">
          <button className="botao-visualizar" onClick={() => navigate('/carrinho')}>
            Visualizar
          </button>
          <button className="botao-pagar" onClick={() => navigate('/pagamento')}>
            Pagar!
          </button>
        </div>
      </div>
    </div>
  );
}
