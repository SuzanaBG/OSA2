import React, { useEffect, useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../styles/PagamentoDinheiro.module.css';
import logoOsa from '/osaCompleto.png';
import iconeDinheiro from '../assets/dinheiro.png';
import { finalizarCompraUniforme } from '../components/finalizarCompraUniforme'
import { CarrinhoContext } from '../context/CarrinhoContextUniformes.jsx';
import { ClienteContext } from '../context/clienteContext.jsx';
import { fetchUniformes } from '../components/fetchUniformes.jsx';

export default function PagamentoDinheiro() {
    const { carrinho } = useContext(CarrinhoContext)
    const { cliente } = useContext(ClienteContext)
    const navigate = useNavigate();
    const [uniformes, setUniformes] = useState([]);

    const carregarTodos = async () => {
        const produtos = await fetchUniformes();
        setUniformes(produtos)
      };
    
      useEffect(() => {
        carregarTodos();
      }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate('/descanso');
        }, 600000);

        return () => clearTimeout(timer);
    }, [navigate]);

    const ok = () => {
        console.log("Chamando função ok")
        const pagamento = {
            formaPagamento: 'Dinheiro',
            pago: 'false'
        }

        finalizarCompraUniforme(pagamento, cliente, carrinho, uniformes)
    }

    return (
        <div className={styles.paginaDinheiro}>
            <button onClick={() => navigate(-1)} className={styles.botaoVoltar}>←</button>
            
            <main className={styles.conteudo}>
                <img src={iconeDinheiro} alt="Dinheiro" className={styles.iconeCabecalho} />
                <h1 className={styles.titulo}>Dinheiro</h1>
                <p className={styles.instrucao}>
                    O pagamento deverá ser<br />realizado juntamente com a<br />retirada do produto com o<br />funcionário responsável.
                </p>
            </main>

            <img src={logoOsa} alt="Logo OSA" className={styles.logoCanto} />

            <button onClick={() => ok()}>OK</button>
        </div>
    );
}
