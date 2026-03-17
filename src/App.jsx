import React, { useState } from 'react';
import Menu from './components/Menu';
import Tabs from './components/Tabs';
import Accordion from './components/Accordion';

const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const containerStyle = {
    fontFamily: 'Arial, sans-serif',
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px'
  };

  const headerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '20px',
    marginBottom: '20px'
  };

  const menuButtonStyle = {
    fontSize: '1.5rem',
    cursor: 'pointer',
    background: 'none',
    border: 'none'
  };

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <button style={menuButtonStyle} onClick={() => setMenuOpen(!menuOpen)}>
          ☰ Menu
        </button>
        <h1>GeekHub</h1>
      </div>

      <Menu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      <Tabs />

      <Accordion />
    </div>
  );
};

export default App;