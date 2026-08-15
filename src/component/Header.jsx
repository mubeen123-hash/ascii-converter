const Header = () => {
  return (
    <header style={{ textAlign: 'center', marginBottom: '2rem' }}>
      <h1 style={{ color: '#646cff', fontSize: '2.5rem', margin: '0 0 0.5rem 0' }}>
        Interactive ASCII Converter
      </h1>
      <p style={{ color: '#888', fontSize: '1.1rem' }}>
        Convert Text to ASCII (Binary, Decimal, Hex) and vice versa in real-time.
      </p>
    </header>
  );
};

export default Header;