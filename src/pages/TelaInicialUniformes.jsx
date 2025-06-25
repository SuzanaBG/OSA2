import React, { useState, useEffect } from 'react'
import '../styles/TelaInicialUniformes.css'
import { supabase } from '../supabase/supabaseClient.jsx'
import { Navigate, useNavigate } from 'react-router-dom';
import { fetchUniformes, Camisas, Casacos, Calcas } from '../components/fetchUniformes.jsx';
import BarraCarrinho from '../components/BarraCarrinho';

import camisaAzul from "../assets/camisaAzul.png";
import agasalho from "../assets/agasalho.png";
import calca from "../assets/calca.png";

export default function TelaInicialUniformes() {    
  const [uniformes, setUniformes] = useState([])
  const [titulo, setTitulo] = useState('null')

  useEffect(() => {
    async function carregarUniformes() {
      const produtos = await fetchUniformes();
      setUniformes(produtos);
      setTitulo("Todos os uniformes:");
    }

    carregarUniformes();
  }, [])

  const navigate = useNavigate();

  const clickId = (id_uniforme) => {
    console.log("O ID é:" + id_uniforme);
    navigate(`/uniforme/${id_uniforme}`);
  }

  const clickCamiseta = async () => {
    async function carregarCamisas() {
      const produtos = await Camisas();
      setUniformes(produtos);
      setTitulo("Camisas:");
    }

    carregarCamisas()
  }

  const clickCasaco = async () => {
    async function carregarCasacos() {
      const produtos = await Casacos();
      setUniformes(produtos);
      setTitulo("Agasalhos:");
    }

    carregarCasacos()
  }

  const clickCalca = async () => {
    async function carregarCalcas() {
      const produtos = await Calcas();
      setUniformes(produtos);
      setTitulo("Calças e Shorts:");
    }

    carregarCalcas()
  }

  return (
    <div className="container">
      <aside className="menu">
        <button className="menu-item" onClick={clickCamiseta}>
            <img src={camisaAzul} alt="Camisa Azul" className="icone-botao" />
            Camisetas
        </button>
        <button className="menu-item" onClick={clickCasaco}>
            <img src={agasalho} alt="agasalho" className="icone-botao" />
            Agasalhos
            </button>
        <button className="menu-item" onClick={clickCalca}>
            <img src={calca} alt="calca" className="icone-botao" />
            Calças e Shorts
            </button>
      </aside>

      <main className="conteudo">
        <h1 className="titulo">{titulo}</h1>
        <div className="grid">
          {(uniformes || []).map((p, index) => (
            <button key={index} className="card" onClick={ () => clickId(p.id_uniforme) }>
              {p.esgotado && <span className="tag">Esgotado</span>}
              <img src={p.Img } className="imagem" />
              <p className="nome">{p.Nome}</p>
              <p className="preco">R${p.Preço},00</p>
            </button>
          ))}   
        </div>
      </main>      
      <img 
      src="/osaCompleto.png"
      alt="Imagem no canto inferior direito" 
      className="imagem-canto-direito" 
    />
    <BarraCarrinho produtos={uniformes} />
    </div>
  );
};