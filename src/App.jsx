import React, { useState, useEffect } from 'react';

const quotesList = [
  {
    text: 'Единственный способ делать великие дела — любить то, что вы делаете.',
    author: 'Стив Джобс'
  },
  {
    text: 'Будущее принадлежит тем, кто верит в красоту своей мечты.',
    author: 'Элеонора Рузвельт'
  },
  {
    text: 'Не ошибается лишь тот, кто ничего не делает.',
    author: 'Теодор Рузвельт'
  },
  {
    text: 'Успех — это способность идти от поражения к поражению, не теряя оптимизма.',
    author: 'Уинстон Черчилль'
  },
  {
    text: 'Код — это поэзия, написанная для машин, но понятная людям.',
    author: 'Неизвестный разработчик'
  }
];

function App() {
  const [quote, setQuote] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotesList.length);
    return quotesList[randomIndex];
  };

  // Загрузка первой цитаты только при первом рендере (Mount)
  useEffect(() => {
    const timer = setTimeout(() => {
      setQuote(getRandomQuote());
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Смена цитаты при нажатии на кнопку
  const handleNewQuote = () => {
    let nextQuote = getRandomQuote();
    // Чтобы новая цитата не повторяла текущую подряд
    while (quote && nextQuote.text === quote.text && quotesList.length > 1) {
      nextQuote = getRandomQuote();
    }
    setQuote(nextQuote);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.title}>Цитата дня</h1>

        {isLoading ? (
          <p style={styles.loading}>Загрузка...</p>
        ) : (
          <div>
            <p style={styles.quoteText}>«{quote.text}»</p>
            <p style={styles.author}>— {quote.author}</p>
            <button style={styles.button} onClick={handleNewQuote}>
              Показать другую цитату
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f4f8',
    fontFamily: 'sans-serif',
    padding: '20px'
  },
  card: {
    backgroundColor: '#ffffff',
    padding: '30px',
    borderRadius: '12px',
    maxWidth: '500px',
    width: '100%',
    textAlign: 'center',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)'
  },
  title: {
    marginTop: 0,
    color: '#1e293b'
  },
  loading: {
    fontSize: '18px',
    color: '#64748b'
  },
  quoteText: {
    fontSize: '20px',
    fontStyle: 'italic',
    color: '#334155',
    lineHeight: '1.5'
  },
  author: {
    fontWeight: 'bold',
    color: '#475569',
    marginBottom: '25px'
  },
  button: {
    backgroundColor: '#2563eb',
    color: '#ffffff',
    border: 'none',
    padding: '12px 20px',
    borderRadius: '8px',
    fontSize: '16px',
    cursor: 'pointer'
  }
};

export default App;
