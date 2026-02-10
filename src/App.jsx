import React from 'react';
import './App.css';
import FamilyCircle from './components/FamilyCircle';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>The Richardson Family Circle</h1>
        <p className="subtitle">
          James Clement Richardson Jr. & Sarah Annis Withenbury
        </p>
      </header>
      <main className="App-main">
        <FamilyCircle />
      </main>
      <footer className="App-footer">
        <p>Richardson Family Genealogy © 2020</p>
      </footer>
    </div>
  );
}

export default App;
