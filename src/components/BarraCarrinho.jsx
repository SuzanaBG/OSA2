import React, { useContext } from 'react';
import { CarrinhoContext } from '../context/CarrinhoContextUniformes';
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
              <img src={produto.Img} alt={produto.Nome} className="img-produto" />
              <div className="info">
                <p className="info-nome">{produto.Nome}</p>
                <p className="info-preco">R${produto.Preço.toFixed(2)}</p>
              </div>
              <div className="controles-item">
                <button onClick={() => removerQuantidadeDoCarrinho(item.id_estoque, 1)} className="botao-controle">－</button>
                <span>{item.quantidade}</span>
                <button onClick={() => adicionarAoCarrinho(item.id_uniforme, item.id_estoque, 1)} className="botao-controle">＋</button>
                <button onClick={() => removerDoCarrinho(item.id_estoque)} className="botao-remover">🗑️</button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="resumo-e-acoes">
        <div className="acoes-carrinho">
          <button className="botao-visualizar" onClick={() => navigate('/carrinho')}>
            Visualizar
          </button>
          <button className="botao-pagar" onClick={() => navigate('/informacoes')}>
            Pagar!
          </button>
        </div>
        <div className="resumo-total">
          <p>Total</p>
          <p><strong>R$ {total.toFixed(2)}</strong></p>
        </div>
      </div>
    </div>
  );
}
