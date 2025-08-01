import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../styles/PagamentoPix.module.css';
import logoOsa from '/osaCompleto.png';
import iconePix from '../assets/pix.png';
import { finalizarCompraUniforme } from '../components/finalizarCompraUniforme'
import { CarrinhoContext } from '../context/CarrinhoContextUniformes.jsx';
import { ClienteContext } from '../context/clienteContext.jsx';
import { fetchUniformes } from '../components/fetchUniformes.jsx';

const IconeSetaAbaixo = () => (
    <svg className={styles.seta} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="12" y1="5" x2="12" y2="19"></line>
        <polyline points="19 12 12 19 5 12"></polyline>
    </svg>
);

export default function PagamentoPix() {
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

    const ok = () => {
        console.log("Chamando função ok")
        const pagamento = {
            formaPagamento: 'Pix',
            pago: 'false'
        }

        finalizarCompraUniforme(pagamento, cliente, carrinho, uniformes)
    }

    useEffect(() => {
        const timer = setTimeout(() => {
            navigate('/descanso');
        }, 600000);

        return () => clearTimeout(timer);
    }, [navigate]);


    return (
        <div className={styles.paginaPix}>
            <button onClick={() => navigate(-1)} className={styles.botaoVoltar}>←</button>
            
            <main className={styles.conteudo}>
                <img src={iconePix} alt="PIX" className={styles.iconePix} />
                <h1 className={styles.tituloPix}>PIX</h1>
                <p className={styles.instrucao}>
                    Escaneie o QR Code na<br />máquina de cartão
                </p>
                <IconeSetaAbaixo />
            </main>

            <img src={logoOsa} alt="Logo OSA" className={styles.logoCanto} />

            <button onClick={() => ok()}>OK</button>
        </div>
    );
}
