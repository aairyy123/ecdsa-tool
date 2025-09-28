import React, { useState } from 'react';
import { verifySignature } from '../utils/ecdsaHelpers';

const Verifier = () => {
    const [message, setMessage] = useState('');
    const [signature, setSignature] = useState('');
    const [publicKey, setPublicKey] = useState('');
    const [verificationResult, setVerificationResult] = useState(null);

    const handleVerifySignature = () => {
        if (!message.trim() || !signature.trim() || !publicKey.trim()) {
            alert('Please fill in all fields');
            return;
        }

        const result = verifySignature(message, signature, publicKey);
        setVerificationResult(result);
    };

    const clearForm = () => {
        setMessage('');
        setSignature('');
        setPublicKey('');
        setVerificationResult(null);
    };

    return (
        <div className="verifier">
            <h2>Signature Verifier</h2>
            
            <div className="input-group">
                <label htmlFor="verify-message">Original Message:</label>
                <textarea
                    id="verify-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Enter the original message..."
                    rows="3"
                />
            </div>

            <div className="input-group">
                <label htmlFor="signature">Digital Signature:</label>
                <textarea
                    id="signature"
                    value={signature}
                    onChange={(e) => setSignature(e.target.value)}
                    placeholder="Enter the digital signature..."
                    rows="3"
                />
            </div>

            <div className="input-group">
                <label htmlFor="public-key">Public Key:</label>
                <textarea
                    id="public-key"
                    value={publicKey}
                    onChange={(e) => setPublicKey(e.target.value)}
                    placeholder="Enter the public key..."
                    rows="3"
                />
            </div>

            <div className="button-group">
                <button 
                    onClick={handleVerifySignature}
                    className="verify-btn"
                >
                    Verify Signature
                </button>
                <button 
                    onClick={clearForm}
                    className="secondary-btn"
                >
                    Clear Form
                </button>
            </div>

            {verificationResult && (
                <div className={`verification-result ${verificationResult.isValid ? 'valid' : 'invalid'}`}>
                    {verificationResult.isValid ? (
                        <>
                            <h3>✅ Signature is VALID</h3>
                            <p>The signature matches the message and was created by the corresponding private key.</p>
                        </>
                    ) : (
                        <>
                            <h3>❌ Signature is INVALID</h3>
                            <p>The signature does not match the message or public key.</p>
                            {verificationResult.error && (
                                <p className="error-detail">Error: {verificationResult.error}</p>
                            )}
                        </>
                    )}
                    
                    <div className="result-details">
                        <strong>Message Hash:</strong>
                        <code>{verificationResult.messageHash}</code>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Verifier;