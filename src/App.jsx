import  { useState } from 'react';
import Header from './component/Header.jsx';
import TextToAscii from './component/TextToAscii.jsx';
import AsciiToText from './component/AsciiToText.jsx';

function App() {
  const [activeTab, setActiveTab] = useState('textToAscii');

  return (
    <div className="app-container">
      <Header />
      
      <div className="tab-navigation">
        <button 
          className={activeTab === 'textToAscii' ? 'tab-btn active' : 'tab-btn'}
          onClick={() => setActiveTab('textToAscii')}
        >
          Text → ASCII
        </button>
        <button 
          className={activeTab === 'asciiToText' ? 'tab-btn active' : 'tab-btn'}
          onClick={() => setActiveTab('asciiToText')}
        >
          ASCII → Text
        </button>
      </div>

      <main className="tab-content">
        {activeTab === 'textToAscii' ? <TextToAscii /> : <AsciiToText />}
      </main>
    </div>
  );
}

export default App;