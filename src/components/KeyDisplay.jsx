import React from 'react';
import { formatKey } from '../utils/ecdsaHelpers';

const KeyDisplay = ({ privateKey, publicKey, onCopy }) => {
    return (
        <div className="key-display">
            <div className="key-section">
                <h3>Private Key (Keep Secret!)</h3>
                <div className="key-box">
                    <pre>{formatKey(privateKey)}</pre>
                    <button 
                        onClick={() => onCopy(privateKey)}
                        className="copy-btn"
                    >
                        Copy Private Key
                    </button>
                </div>
            </div>
            
            <div className="key-section">
                <h3>Public Key (Can Share)</h3>
                <div className="key-box">
                    <pre>{formatKey(publicKey)}</pre>
                    <button 
                        onClick={() => onCopy(publicKey)}
                        className="copy-btn"
                    >
                        Copy Public Key
                    </button>
                </div>
            </div>
        </div>
    );
};

export default KeyDisplay;