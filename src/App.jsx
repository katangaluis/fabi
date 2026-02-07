import React, { useState } from 'react';
import { galleryData } from './data/galleryData';
import GalleryItem from './components/GalleryItem';
import MessageDisplay from './components/MessageDisplay';
import { Cloud } from 'lucide-react';

function App() {
  const [activeMessage, setActiveMessage] = useState(null);

  const handleItemClick = (message) => {
    setActiveMessage(message);
  };

  return (
    <div className="container">
      <header className="header">
        <div className="header-icon">
          <Cloud fill="#87CEEB" stroke="#4682B4" size={24} />
          <span className="header-tag">Para Ti</span>
          <Cloud fill="#87CEEB" stroke="#4682B4" size={24} />
        </div>
        <h1 className="main-title">
          La Galería de Fabi
        </h1>
        <p className="subtitle">
          Un cielo lleno de recuerdos bonitos. Haz click en cada foto para descubrir un mensaje especial.
        </p>
      </header>

      <main className="gallery-grid">
        {galleryData.map((item) => (
          <GalleryItem
            key={item.id}
            item={item}
            onClick={handleItemClick}
          />
        ))}
      </main>

      <MessageDisplay
        message={activeMessage}
        onClose={() => setActiveMessage(null)}
      />

      <footer className="footer">
        Hecho con mucho amor ❤️
      </footer>
    </div>
  );
}

export default App;
