import React, { useState } from 'react';
import { signMessage } from '../utils/ecdsaHelpers';
import { generateRandomMessage } from '../utils/cryptoUtils';

const Signer = ({ keys }) => {
    const [message, setMessage] = useState('');
    const [signatureResult, setSignatureResult] = useState(null);
    const [error, setError] = useState('');

    const handleSignMessage = () => {
        if (!keys?.privateKey) {
            setError('Please generate keys first');
            return;
        }

        if (!message.trim()) {
            setError('Please enter a message to sign');
            return;
        }

        try {
            const result = signMessage(message, keys.privateKey);
            setSignatureResult(result);
            setError('');
        } catch (err) {
            setError(err.message);
            setSignatureResult(null);
        }
    };

    const handleUseRandomMessage = () => {
        setMessage(generateRandomMessage());
    };

    const handleCopySignature = () => {
        if (signatureResult?.signature) {
            navigator.clipboard.writeText(signatureResult.signature);
            alert('Signature copied to clipboard!');
        }
    };

    return (
        <div className="signer">
            <h2>Message Signer</h2>
            
            <div className="input-group">
                <label htmlFor="message">Message to Sign:</label>
                <textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Enter your message here..."
                    rows="4"
                />
                <button 
                    onClick={handleUseRandomMessage}
                    className="secondary-btn"
                >
                    Use Random Message
                </button>
            </div>

            <button 
                onClick={handleSignMessage}
                disabled={!keys?.privateKey}
                className="sign-btn"
            >
                Sign Message
            </button>

            {error && <div className="error">{error}</div>}

            {signatureResult && (
                <div className="signature-result">
                    <h3>Signature Created Successfully</h3>
                    
                    <div className="result-section">
                        <strong>Original Message:</strong>
                        <p>{signatureResult.message}</p>
                    </div>

                    <div className="result-section">
                        <strong>Message Hash (SHA-256):</strong>
                        <code>{signatureResult.messageHash}</code>
                    </div>

                    <div className="result-section">
                        <strong>Digital Signature:</strong>
                        <div className="signature-box">
                            <code>{signatureResult.signature}</code>
                            <button 
                                onClick={handleCopySignature}
                                className="copy-btn small"
                            >
                                Copy Signature
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Signer;