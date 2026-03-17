import React from 'react';

const Menu = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleItemClick = () => {
    if (onClose) onClose();
  };

  const menuStyle = { /* ... */ };
  const itemStyle = { /* ... */ };

  return (
    <ul style={menuStyle}>
      <li style={itemStyle} onClick={handleItemClick}>🏠 Início</li>
      <li style={itemStyle} onClick={handleItemClick}>🎮 Jogos</li>
      <li style={itemStyle} onClick={handleItemClick}>💻 Programação</li>
      <li style={itemStyle} onClick={handleItemClick}>📞 Contato</li>
    </ul>
  );
};

export default Menu;