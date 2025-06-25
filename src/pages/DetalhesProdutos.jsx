import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CarrinhoContext } from '../context/CarrinhoContext.jsx';
import { detalheUniforme } from '../components/fetchUniformes.jsx';
import { adicionarCarrinhoTamanho } from '../components/addCarrinho.jsx';
import BarraCarrinho from '../components/BarraCarrinho';
import styles from '../styles/DetalhesProdutos.module.css';
import { buscarUniformesPorIds } from '../components/fetchUniformes.jsx';

export default function DetalhesProdutos() {
  const [uniformes, setUniformes] = useState([]);
  const { id_uniforme } = useParams();
  const navigate = useNavigate();
  const { adicionarAoCarrinho, carrinho } = useContext(CarrinhoContext);
  const [tamanho, setTamanho] = useState('');
  const [qtdSelecionado, setQtdSelecionado] = useState(1);
  const [produtosDoCarrinho, setProdutosDoCarrinho] = useState([]);

  useEffect(() => {
    async function carregarUniforme() {
      const produtos = await detalheUniforme(id_uniforme);
      setUniformes(produtos);
    }
    carregarUniforme();
  }, [id_uniforme]);

  useEffect(() => {
    async function carregarProdutosCarrinho() {
      const ids = [...new Set(carrinho.map(item => item.id_uniforme))];
      if (ids.length > 0) {
        const produtos = await buscarUniformesPorIds(ids);
        setProdutosDoCarrinho(produtos);
      } else {
        setProdutosDoCarrinho([]);
      }
    }

    carregarProdutosCarrinho();
  }, [carrinho]);


  const adicionarCarrinho = () => {
    if (!tamanho) {
      alert("Selecione um tamanho!");
      return;
    }

    const produto = uniformes[0]; // Só vem 1 produto no detalhe

    adicionarCarrinhoTamanho({
      id_uniforme: produto.id_uniforme,
      tamanho,
      qtdSelecionado,
      adicionarAoCarrinho,
    });
  };

  return (
    <>
      <button onClick={() => navigate('/')} className={styles.botaoVoltar}>←</button>

      <div className={styles.container}>
        {uniformes.map((p, index) => (
          <div key={index} className={styles.card}>
            <img src={p.Img} className={styles.imagemCamisa} alt={p.Nome} />
            <div className={styles.cardContent}>
              <p className={styles.nome}>{p.Nome}</p>
              <p className={styles.preco}>R${p.Preço},00</p>
              <p className={styles.descricao}>{p.Descricao}</p>

              <div>
                {["PP", "P", "M", "G", "GG"].map(tam => (
                  <div key={tam} className={styles.wrapper}>
                    <input
                      type="radio"
                      id={`tamanho-${tam}`}
                      name="tamanho"
                      value={tam}
                      checked={tamanho === tam}
                      onChange={(e) => setTamanho(e.target.value)}
                      className={styles.input}
                    />
                    <label htmlFor={`tamanho-${tam}`} className={styles.label}>{tam}</label>
                  </div>
                ))}
              </div>

              <select
                className={styles.qtd}
                value={qtdSelecionado}
                onChange={(e) => setQtdSelecionado(parseInt(e.target.value))}
              >
                {[1, 2, 3, 4, 5].map(n => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>

              <button className={styles.botao} onClick={adicionarCarrinho}>
                ADICIONAR AO CARRINHO!
              </button>
            </div>
          </div>
        ))}
      </div>

      <BarraCarrinho produtos={produtosDoCarrinho} />
      <img src="/osaCompleto.png" alt="Osa" className={styles.imagemCanto} />
    </>
  );
}
