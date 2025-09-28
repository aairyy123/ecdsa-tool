import React, { useState } from 'react';
import { generateKeyPair } from '../utils/ecdsaHelpers';
import KeyDisplay from './KeyDisplay';

const KeyGenerator = ({ onKeysGenerated }) => {
    const [keys, setKeys] = useState(null);
    const [copiedKey, setCopiedKey] = useState('');

    const handleGenerateKeys = () => {
        const newKeys = generateKeyPair();
        setKeys(newKeys);
        onKeysGenerated(newKeys);
    };

    const handleCopyKey = (key) => {
        navigator.clipboard.writeText(key);
        setCopiedKey(key.substring(0, 16) + '...');
        setTimeout(() => setCopiedKey(''), 2000);
    };

    return (
        <div className="key-generator">
            <h2>ECDSA Key Generator</h2>
            
            <button 
                onClick={handleGenerateKeys}
                className="generate-btn"
            >
                Generate New Key Pair
            </button>

            {copiedKey && (
                <div className="copy-notification">
                    Copied: {copiedKey}
                </div>
            )}

            {keys && (
                <KeyDisplay 
                    privateKey={keys.privateKey}
                    publicKey={keys.publicKey}
                    onCopy={handleCopyKey}
                />
            )}

            <div className="warning">
                <strong>⚠️ Important:</strong> Never share your private key! 
                It should be kept secret and secure.
            </div>
        </div>
    );
};

export default KeyGenerator;