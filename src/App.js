import React from 'react';
import './App.css';
import FamilyCircle from './components/FamilyCircle';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>The Richardson Family Circle</h1>
        <p>Interactive Genealogical Visualization</p>
      </header>
      <main className="App-main">
        <FamilyCircle />
      </main>
    </div>
  );
}

export default App;
