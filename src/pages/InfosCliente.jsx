import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from '../styles/InfosCliente.module.css';
import logoOsa from '/osaCompleto.png';
import { fetchClientes, adicionarCliente } from '../components/fetchClientes';
import { ClienteContext } from '../context/clienteContext';

export default function InfosCliente() {
    const navigate = useNavigate();
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [tipoUsuario, setTipoUsuario] = useState('');
    const {cliente, adicionarClienteContext} = useContext(ClienteContext)

    const handleCancel = () => {
        navigate('/carrinho');
    };

    const handleOk = () => {
        if (!nome || !email || !tipoUsuario) {
            alert('Por favor, preencha todos os campos.');
            return;
        }
        if (!isValidEmail(email)) {
            alert("Por favor, insira um email válido.")
            return
        }
        adicionarClienteNovo()
    }

    const adicionarClienteNovo = async () => {
        const todosCliente = await fetchClientes()

        const clienteExiste = todosCliente.find(cliente =>
            cliente.Nome === nome &&
            cliente.Email === email &&
            cliente.Categoria === tipoUsuario
        )

        if (!clienteExiste) {
            const clienteNovo = {
                nome: nome,
                email: email, 
                categoria: tipoUsuario
            }
            const clienteNovoId = await adicionarCliente(clienteNovo)
            adicionarClienteContext(clienteNovoId)
            navigate('/confirmacao-compra');
        } else if (clienteExiste) {
            adicionarClienteContext(clienteExiste.id_cliente)
            navigate('/confirmacao-compra');
        }
    }

    const isValidEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    return (
        <div className={styles.paginaPagamento}>
            <button onClick={() => navigate(-1)} className={styles.botaoVoltar}>←</button>

            <header className={styles.cabecalho}>
                <h1>Precisamos de algumas informações antes de finalizarmos sua compra.</h1>
            </header>

            <main className={styles.formContainer}>
                <div className={styles.campoForm}>
                    <label htmlFor="nome">Nome:</label>
                    <input
                        type="text"
                        id="nome"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                    />
                </div>
                <div className={styles.campoForm}>
                    <label htmlFor="email">E-mail:</label>
                    <input
                        type="email"
                        id="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <div className={styles.campoForm}>
                    <label htmlFor="tipoUsuario">Você é:</label>
                    <select
                        id="tipoUsuario"
                        value={tipoUsuario}
                        onChange={(e) => setTipoUsuario(e.target.value)}
                    >
                        <option value="" disabled>Selecione uma opção</option>
                        <option value="Aluno">Aluno</option>
                        <option value="Responsável">Responsável</option>
                        <option value="Professor">Professor</option>
                        <option value="Funcionário">Funcionário</option>
                    </select>
                </div>

                <div className={styles.botoesAcao}>
                    <button className={styles.botaoCancelar} onClick={handleCancel}>Cancelar</button>
                    <button className={styles.botaoOk} onClick={handleOk}>Ok</button>
                </div>
            </main>

            <img src={logoOsa} alt="Logo OSA" className={styles.logoCanto} />
        </div>
    );
}
