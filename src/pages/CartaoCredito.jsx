import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../styles/CartaoCredito.module.css';
import logoOsa from '/osaCompleto.png';
import iconeCartao from '../assets/cartao.png';
import { finalizarCompraUniforme } from '../components/finalizarCompraUniforme'
import { CarrinhoContext } from '../context/CarrinhoContextUniformes.jsx';
import { ClienteContext } from '../context/clienteContext.jsx';
import { fetchUniformes } from '../components/fetchUniformes.jsx';

export default function CartaoCredito() {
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
            formaPagamento: 'Crédito',
            pago: 'false'
        }
    
        finalizarCompraUniforme(pagamento, cliente, carrinho, uniformes)
    }

    return (
        <div className={styles.paginaCartaoCredito}>
            <button onClick={() => navigate(-1)} className={styles.botaoVoltar}>←</button>
            
            <main className={styles.conteudo}>
                <img src={iconeCartao} alt="Cartão" className={styles.iconeCabecalho} />
                <h1 className={styles.titulo}>Cartão de Crédito selecionado.</h1>
                <p className={styles.instrucao}>
                    Insira ou aproxime o<br />cartão na máquina
                </p>
            </main>

            <img src={logoOsa} alt="Logo OSA" className={styles.logoCanto} />

            <button onClick={() => ok()}>OK</button>
        </div>
    );
}
