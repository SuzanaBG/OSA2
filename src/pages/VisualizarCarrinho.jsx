import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CarrinhoContext } from '../context/CarrinhoContextUniformes';
import { buscarDetalhesDoCarrinho } from '../components/fetchUniformes';
import styles from '../styles/VisualizarCarrinho.module.css'; 

export default function VisualizarCarrinho() {
    const { carrinho, removerDoCarrinho, adicionarAoCarrinho, removerQuantidadeDoCarrinho } = useContext(CarrinhoContext);
    const [produtosDetalhado, setProdutosDetalhado] = useState([]);
    const [total, setTotal] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        async function carregarDetalhes() {
            if (carrinho.length > 0) {
                const detalhes = await buscarDetalhesDoCarrinho(carrinho);
                setProdutosDetalhado(detalhes);

                const valorTotal = detalhes.reduce((acc, item) => {
                    return acc + (item.Preço * item.quantidade);
                }, 0)
                setTotal(valorTotal);
            } else {
                setProdutosDetalhado([]);
                setTotal(0);
            }
        }

        carregarDetalhes();
    }, [carrinho]);

    if (carrinho.length === 0) {
        return (
            <div className={styles.carrinhoVazio}>
                <h1>Seu carrinho está vazio</h1>
                <button onClick={() => navigate('/uniformes')} className={styles.botaoVoltarLoja}>
                    Voltar para a loja
                </button>
            </div>
        );
    }

    return (
        <div className={styles.paginaCarrinho}>
            <button onClick={() => navigate('/uniformes')} className={styles.botaoVoltar}>←</button>

            <header className={styles.cabecalhoCarrinho}>
                <h1>Meu Carrinho</h1>
            </header>

            <main className={styles.listaItens}>
                {produtosDetalhado.map(item => (
                    <div key={item.id_estoque} className={styles.itemCard}>
                        <img src={item.Img} alt={item.Nome} className={styles.itemImagem} />
                        <div className={styles.itemDetalhes}>
                            <p className={styles.itemNome}>{item.Nome}</p>
                            <p className={styles.itemPreco}>R${item.Preço.toFixed(2)}</p>
                            <p className={styles.itemInfoAdicional}>Tamanho: {item.Tamanho}</p>
                            <div className={styles.itemControlesQtd}>
                                <button onClick={() => removerQuantidadeDoCarrinho(item.id_estoque, 1)} className={styles.botaoQtd}>-</button>
                                <span>{item.quantidade}</span>
                                <button onClick={() => adicionarAoCarrinho(item.id_uniforme, item.id_estoque, 1)} className={styles.botaoQtd}>+</button>
                            </div>
                        </div>
                        <button onClick={() => removerDoCarrinho(item.id_estoque)} className={styles.itemRemoverBtn}>
                            <span role="img" aria-label="Remover">🗑️</span>
                        </button>
                    </div>
                ))}
            </main>

            <footer className={styles.rodapeCarrinho}>
                <div className={styles.totalInfo}>
                    <p>Seu carrinho tem um total de:</p>
                    <p className={styles.totalPreco}>R${total.toFixed(2)}</p>
                </div>
                <button className={styles.botaoPagarCarrinho} onClick={() => navigate('/informacoes')}>
                    Pagar!
                </button>
            </footer>
        </div>
    );
}
