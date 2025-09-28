import React, { useState } from 'react';
import KeyGenerator from './components/Keygenerator';
import Signer from './components/Signer';
import Verifier from './components/Verifier';
import './App.css';

function App() {
    const [currentKeys, setCurrentKeys] = useState(null);

    const handleKeysGenerated = (keys) => {
        setCurrentKeys(keys);
    };

    return (
        <div className="App">
            <header className="App-header">
                <h1>ECDSA Digital Signature Tool</h1>
                <p>Generate keys, sign messages, and verify signatures using ECDSA with secp256k1</p>
            </header>

            <main className="App-main">
                <div className="container">
                    <section className="section">
                        <KeyGenerator onKeysGenerated={handleKeysGenerated} />
                    </section>

                    <section className="section">
                        <Signer keys={currentKeys} />
                    </section>

                    <section className="section">
                        <Verifier />
                    </section>
                </div>
            </main>

            <footer className="App-footer">
                <p>Built with React & Elliptic.js | ECDSA secp256k1 | SHA-256</p>
            </footer>
        </div>
    );
}

export default App;