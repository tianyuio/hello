import React from 'react';
import Typing from './Typing';

function App() {
  const texts = [
    "你好",
    "hello",
    "नमस्ते",
    "сәлем",
    "你好",
    "哈囉",
    "こんにちは",
    "hola",
    "bonjour",
    "hallo",
    "привет",
    "olá",
    "안녕하세요",
    "merhaba",
    "hallo",
    "مرحبًا",
    "สวัสดี",
    "hej",
    "hej",
    "xin chào",
    "hei",
    "cześć",
    "hei",
    "halo",
    "שלום",
    "χαίρετε",
    "salut",
    "helló",
    "ahoj",
    "hola",
    "ahoj",
    "привіт",
    "dobar dan",
    "helo",
    "здравей",
    "pozdravljeni",
    "sveiki",
    "ciao"
  ];

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh'
    }}>
      <div style={{ 
        width: '80%', 
        maxWidth: '600px',
        textAlign: 'center'
      }}>
        <Typing 
          texts={texts}
          speed={150} 
          pauseDuration={1500}
        />
      </div>
    </div>
  );
}

export default App;