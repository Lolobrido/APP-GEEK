import React, { useState } from 'react';

const Tabs = () => {
  const [activeTab, setActiveTab] = useState('games');

  const tabs = [
    {
      id: 'games',
      label: '🎮 Games',
      content: (
        <ul>
          <li>Elden Ring</li>
          <li>The Witcher 3: Wild Hunt</li>
          <li>God of War Ragnarök</li>
          <li>Baldur's Gate 3</li>
          <li>Ghost of Tsushima</li>
        </ul>
      )
    },
    {
      id: 'tecnologia',
      label: '💻 Tecnologia',
      content: (
        <ul>
          <li>O sistema de e-mail (Mailbox) foi criado em 1965, enquanto a Arpanet, precursora da internet, surgiu em 1969.</li>
          <li>Inventado por Douglas Engelbart em 1964, o primeiro protótipo do mouse era feito de madeira e tinha apenas um botão.</li>
          <li>O logotipo do navegador Mozilla Firefox retrata um panda vermelho, e não uma raposa como muitos pensam.</li>
          <li>Ada Lovelace, uma matemática britânica, é reconhecida por ter escrito a primeira linha de código de programação em 1843.</li>
          <li> Em 1956, a IBM lançou o primeiro disco rígido (RAMAC), que pesava mais de uma tonelada e armazenava apenas 5 MB de dados.</li>
        </ul>
      )
    },
    {
      id: 'programacao',
      label: '⚙️ Programação',
      content: (
        <ul>
          <li>C#</li>
          <li>Python</li>
          <li>JavaScript</li>
          <li>HTML</li>
          <li>Assembly</li>
        </ul>
      )
    }
  ];

  const tabsContainerStyle = {
    display: 'flex',
    gap: '10px',
    marginBottom: '20px'
  };

  const tabStyle = {
    padding: '10px',
    background: '#e0e0e0',
    cursor: 'pointer',
    borderRadius: '5px 5px 0 0'
  };

  const activeTabStyle = {
    background: '#fff',
    borderBottom: '2px solid #007bff',
    fontWeight: 'bold'
  };

  const contentStyle = {
    padding: '20px',
    border: '1px solid #ccc',
    borderRadius: '0 5px 5px 5px',
    background: '#fafafa'
  };

  return (
    <div>
      <div style={tabsContainerStyle}>
        {tabs.map(tab => (
          <div
            key={tab.id}
            style={{
              ...tabStyle,
              ...(activeTab === tab.id ? activeTabStyle : {})
            }}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </div>
        ))}
      </div>
      <div style={contentStyle}>
        {tabs.find(tab => tab.id === activeTab).content}
      </div>
    </div>
  );
};

export default Tabs;