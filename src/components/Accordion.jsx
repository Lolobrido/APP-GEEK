import React, { useState } from 'react';

const Accordion = () => {
  const [items, setItems] = useState([
    { id: 1, question: 'O que é React?', answer: 'React é uma biblioteca JavaScript de código aberto, desenvolvida pelo Facebook (Meta), voltada para a criação de interfaces de usuário (UIs) interativas e eficientes em aplicações web e móveis.', open: false },
    { id: 2, question: 'Para que serve o useState?', answer: 'O useState é um Hook do React usado para adicionar e gerenciar o estado local em componentes funcionais. Ele permite que variáveis armazenem dados (strings, números, booleanos, arrays, objetos) e, ao serem atualizadas, forçam o React a re-renderizar o componente automaticamente para refletir as mudanças na tela.', open: false },
    { id: 3, question: 'O que são eventos em interfaces?', answer: 'Eventos em interfaces são ações ou ocorrências detectadas pelo sistema, como cliques, toques, toques de teclado ou carregamento de página, que disparam respostas automáticas no software.', open: false },
  ]);

  const toggleItem = (id) => {
    setItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, open: !item.open } : item
      )
    );
  };

  const accordionStyle = {
    marginTop: '30px'
  };

  const itemStyle = {
    border: '1px solid #ccc',
    marginBottom: '10px',
    borderRadius: '5px'
  };

  const questionStyle = {
    padding: '15px',
    background: '#e9e9e9',
    cursor: 'pointer',
    margin: 0,
    fontWeight: 'bold'
  };

  const answerStyle = {
    padding: '15px',
    background: '#fff',
    borderTop: '1px solid #ccc'
  };

  return (
    <div style={accordionStyle}>
      <h2>Perguntas Frequentes</h2>
      {items.map(item => (
        <div key={item.id} style={itemStyle}>
          <div style={questionStyle} onClick={() => toggleItem(item.id)}>
            {item.question}
          </div>
          {item.open && <div style={answerStyle}>{item.answer}</div>}
        </div>
      ))}
    </div>
  );
};

export default Accordion;