import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CarrinhoContext } from '../context/CarrinhoContextUniformes.jsx';
import { detalheUniforme, buscarUniformesPorIds, buscarImagens } from '../components/fetchUniformes.jsx';
import { adicionarCarrinhoTamanho } from '../components/addCarrinho.jsx';
import BarraCarrinho from '../components/BarraCarrinho';
import styles from '../styles/DetalhesProdutos.module.css';

export default function DetalhesProdutos() {
  const [uniforme, setUniforme] = useState(null);
  const { id_uniforme } = useParams();
  const navigate = useNavigate();
  const { adicionarAoCarrinho, carrinho } = useContext(CarrinhoContext);
  const [tamanho, setTamanho] = useState('');
  const [qtdSelecionado, setQtdSelecionado] = useState(1);
  const [produtosDoCarrinho, setProdutosDoCarrinho] = useState([]);
  const [imgs, setImgs] = useState([]);
  const [indiceImagemAtual, setIndiceImagemAtual] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [produtoEsgotado, setProdutoEsgotado] = useState(false); 
  const [qtd, setQtd] = useState([]);
  const [esgotado, setEsgotado] = useState(false);

  useEffect(() => {
    async function carregarUniforme() {
      const produto = await detalheUniforme(id_uniforme);
      setUniforme(produto);
      if (produto) {
        if (produto.esgotado) {
          setProdutoEsgotado(true);
        }
      }
    }
    carregarUniforme();
  }, [id_uniforme]);

  useEffect(() => {
    if (!id_uniforme) {
      console.warn('id_uniforme indefinido ou inválido');
      return;
    }

    async function buscarImagensId() {
      const imgs = await buscarImagens(id_uniforme);
      setImgs(imgs);
    }
    buscarImagensId();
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

  const handleAdicionarCarrinho = () => {
    if (!tamanho) {
      setFeedback("Por favor, selecione um tamanho!");
      setTimeout(() => setFeedback(''), 3000);
      return;
    }

    const isDisponivel = uniforme.tamanhosDisponiveis.includes(tamanho);
    if (!isDisponivel) {
      setFeedback("Este tamanho está esgotado.");
      setTimeout(() => setFeedback(''), 3000);
      return;
    }

    adicionarCarrinhoTamanho({
      id_uniforme: uniforme.id_uniforme,
      tamanho,
      qtdSelecionado,
      adicionarAoCarrinho,
    });

    setFeedback(`${qtdSelecionado} item(s) adicionado(s) ao carrinho!`);
    setTimeout(() => setFeedback(''), 3000);
  };

  const proximo = () => {
    setIndiceImagemAtual(indiceImagemAtual + 1);
  }

  const anterior = () => {
    setIndiceImagemAtual(indiceImagemAtual - 1);
  }

  if (!uniforme) {
    return <div>Carregando...</div>;
  }

  const tamanhoEsgotado = (tamanho) => {
    const disponiveis = uniforme?.tamanhosDisponiveis || [];

    let encontrado = false;
  
    for (let x = 0; x <= disponiveis.length; x++) {
      if (tamanho === disponiveis[x]) {
        encontrado = true;
        break;
      }
    }

    if (encontrado) {
      console.log("Tamanho disponível");
      setEsgotado(false);
      setTamanho(tamanho);
      obterQtd(tamanho);
    } else {
      console.log("Tamanho esgotado");
      setEsgotado(true);
    }
  }

  const obterQtd = (tamanho) => {
    const lista = uniforme?.qtdDisponivel || [];

    const item = lista.find(e => e.tamanho === tamanho);

    if (item) {
      console.log(`Quantidade disponível para ${tamanho}: ${item.quantidade}`);
      const arrayQtd = Array.from({ length: item.quantidade }, (_, i) => i + 1);
      console.log("arrayQtd:", arrayQtd);
      setQtd(arrayQtd);

    } else {
      console.log("Tamanho não encontrado");
    }
  }

  return (
    <>
      <button onClick={() => navigate('/uniformes')} className={styles.botaoVoltar}>←</button>

      <div className={styles.container}>
        <div className={styles.card}>
          <div className={styles.imagemWrapper}>
            {produtoEsgotado && (
              <div className={styles.avisoProdutoEsgotado}>
                ESGOTADO
              </div>
            )}
            <button onClick={anterior} className={`${styles.navArrow} ${styles.prev}`} disabled={indiceImagemAtual === 0}>&#8249;</button>
            {uniforme && (
              <img
                src={imgs[indiceImagemAtual]?.Imagem}
                className={styles.imagemCamisa}
                alt={uniforme.Nome}
                onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x600/ccc/333?text=Imagem+Indisponível'; }}
              />
            )}
            <button onClick={proximo} className={`${styles.navArrow} ${styles.next}`} disabled={indiceImagemAtual === 3}>&#8250;</button>
          </div>

          <div className={styles.cardContent}>
            <h1 className={styles.nome}>{uniforme.Nome}</h1>
            <p className={styles.preco}>R${uniforme.Preço.toFixed(2)}</p>
            <p className={styles.descricao}>{uniforme.Descricao}</p>

            <div className={styles.tamanhosContainer}>
              {uniforme?.tamanhos?.map(tam => {
                const isDisponivel = uniforme.tamanhosDisponiveis.includes(tam);
                return (
                  <div key={tam} className={styles.wrapper}>
                    <input
                      type="radio"
                      id={`tamanho-${tam}`}
                      name="tamanho"
                      value={tam}
                      checked={tamanho === tam}
                      onChange={(e) => tamanhoEsgotado(e.target.value)}
                      className={styles.input}
                      disabled={!isDisponivel}
                    />
                    <label htmlFor={`tamanho-${tam}`} className={`${styles.label} ${!isDisponivel ? styles.esgotado : ''}`}>
                      {tam}
                    </label>
                  </div>
                );
              })}
            </div>

            <div className={styles.acoes}>

              <select
                className={styles.qtd}
                value={qtdSelecionado}
                onChange={(e) => setQtdSelecionado(parseInt(e.target.value))}
              >
                {qtd.map(n => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>

              <button
                className={styles.botao}
                onClick={handleAdicionarCarrinho}
                disabled={produtoEsgotado}
              >
                ADICIONAR AO CARRINHO!
              </button>
            </div>
            {feedback && <p className={styles.feedback}>{feedback}</p>}
          </div>
        </div>
      </div>

      <BarraCarrinho produtos={produtosDoCarrinho} />
    </>
  );
}
