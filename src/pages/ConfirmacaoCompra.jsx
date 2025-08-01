import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CarrinhoContext } from '../context/CarrinhoContextUniformes';
import { buscarDetalhesDoCarrinho } from '../components/fetchUniformes';
import styles from '../styles/ConfirmacaoCompra.module.css';
import logoOsa from '/osaCompleto.png';

export default function ConfirmacaoCompra() {
    const { carrinho } = useContext(CarrinhoContext);
    const [produtosDetalhado, setProdutosDetalhado] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        async function carregarDetalhes() {
            if (carrinho.length > 0) {
                const detalhes = await buscarDetalhesDoCarrinho(carrinho);
                setProdutosDetalhado(detalhes);
            }
        }
        carregarDetalhes();
    }, [carrinho]);

    const handleConfirm = () => {
        navigate('/termos-de-uso');
    };

    const handleCancel = () => {
        navigate(-1);
    };

    return (
        <div className={styles.paginaConfirmacao}>
            <button onClick={() => navigate(-1)} className={styles.botaoVoltar}>←</button>
            <h1 className={styles.cabecalho}>Confirmação de compra:</h1>

            <main className={styles.containerConfirmacao}>
                <h2>Você está comprando:</h2>
                <div className={styles.listaItens}>
                    {produtosDetalhado.map(item => (
                        <div key={item.id_estoque} className={styles.itemCard}>
                            <img src={item.Img} alt={item.Nome} className={styles.itemImagem} />
                            <div className={styles.itemDetalhes}>
                                <p className={styles.itemNome}>{item.Nome}</p>
                                <p className={styles.itemPreco}>R${item.Preço.toFixed(2)}</p>
                                <p className={styles.itemInfoAdicional}>Tamanho: {item.Tamanho} Quantidade: {item.quantidade}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className={styles.botoesAcao}>
                    <button className={styles.botaoCancelar} onClick={handleCancel}>Cancelar</button>
                    <button className={styles.botaoOk} onClick={handleConfirm}>Ok</button>
                </div>
            </main>

            <img src={logoOsa} alt="Logo OSA" className={styles.logoCanto} />
        </div>
    );
}
