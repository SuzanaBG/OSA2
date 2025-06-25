import React, { useState, useEffect } from "react";
import { supabase } from '../supabase/supabaseClient.jsx'

export async function fetchUniformes() {
  const { data, error } = await supabase
    .from('Uniformes')
    .select(`
      id_uniforme,
      Nome,
      Img,
      Preço,
      Estoque_uniforme(Qtd_estoque)
    `);

  if (error || !data) {
    console.error('Erro ao buscar uniformes:', error);
    return []; 
  }

  const produtos = data.map(item => {
    const totalEstoque = item.Estoque_uniforme
      ? item.Estoque_uniforme.reduce((soma, e) => soma + e.Qtd_estoque, 0)
      : 0;

    return {
      ...item,
      esgotado: totalEstoque <= 0,
    };
  });

  return produtos;
}

export async function Camisas() {
  const { data, error } = await supabase
          .from('Uniformes')
          .select(`
          id_uniforme,
          Nome,
          Img,
          Preço,
          Categoria,
          Estoque_uniforme(Qtd_estoque)
        `)
        .eq('Categoria', 'Camiseta');

        if (error || !data) {
          console.error('Erro ao buscar uniformes:', error);
          return []; 
        }

        const produtos = data.map(item => {
        const totalEstoque = item.Estoque_uniforme
          ? item.Estoque_uniforme.reduce((soma, e) => soma + e.Qtd_estoque, 0)
          : 0;
  
        return {
          ...item,
          esgotado: totalEstoque <= 0,
        };
        });
      
    return produtos;
}

export async function Casacos() {
  const { data, error } = await supabase
          .from('Uniformes')
          .select(`
          id_uniforme,
          Nome,
          Img,
          Preço,
          Categoria,
          Estoque_uniforme(Qtd_estoque)
        `)
        .eq('Categoria', 'Casaco');

        if (error || !data) {
          console.error('Erro ao buscar uniformes:', error);
          return []; 
        }

        const produtos = data.map(item => {
        const totalEstoque = item.Estoque_uniforme
          ? item.Estoque_uniforme.reduce((soma, e) => soma + e.Qtd_estoque, 0)
          : 0;
  
        return {
          ...item,
          esgotado: totalEstoque <= 0,
        };
        });
      
      return produtos;
}

export async function Calcas() {
  const { data, error } = await supabase
          .from('Uniformes')
          .select(`
          id_uniforme,
          Nome,
          Img,
          Preço,
          Categoria,
          Estoque_uniforme(Qtd_estoque)
        `)
        .eq('Categoria', 'Calca');

        if (error || !data) {
          console.error('Erro ao buscar uniformes:', error);
          return []; 
        }

        const produtos = data.map(item => {
        const totalEstoque = item.Estoque_uniforme
          ? item.Estoque_uniforme.reduce((soma, e) => soma + e.Qtd_estoque, 0)
          : 0;
  
        return {
          ...item,
          esgotado: totalEstoque <= 0,
        };
        });
 
      return produtos;
}

export async function detalheUniforme(id_uniforme) {
      const { data, error } = await supabase
        .from('Uniformes')
        .select(`
          id_uniforme,
          Nome,
          Img,
          Preço,
          Descricao,
          Estoque_uniforme(Qtd_estoque, Tamanho)
        `)
        .eq('id_uniforme', id_uniforme);

      if (error) {
        console.error('Erro ao buscar uniformes:', error);
      } else {
        const produtos = data.map(item => {
          const tamanhosEsgotados = item.Estoque_uniforme.reduce((acc, estoque) => {
            if (estoque.Qtd_estoque <= 0) {
              acc.push(estoque.Tamanho);
            }
            return acc;
          }, []);
          return { ...item, tamanhosEsgotados };
        });
        return produtos;
      }
}

export async function buscarUniformesPorIds(ids) {
  if (!ids || ids.length === 0) return [];

  const { data, error } = await supabase
    .from('Uniformes')
    .select(`
      id_uniforme,
      Nome,
      Img,
      Preço,
      Estoque_uniforme(Qtd_estoque)
    `)
    .in('id_uniforme', ids);

  if (error) {
    console.error('Erro ao buscar uniformes por ids:', error);
    return [];
  }

  const produtos = data.map(item => {
    const totalEstoque = item.Estoque_uniforme
      ? item.Estoque_uniforme.reduce((soma, e) => soma + e.Qtd_estoque, 0)
      : 0;

    return {
      ...item,
      esgotado: totalEstoque <= 0,
    };
  });

  return produtos;
}
