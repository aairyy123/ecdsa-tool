import EC from 'elliptic';
import { sha256Hash, bytesToHex, hexToBytes } from './cryptoUtils';

const ec = new EC.ec('secp256k1');

/**
 * Generate ECDSA key pair
 * @returns {Object} - { privateKey: string, publicKey: string }
 */
export const generateKeyPair = () => {
    const keyPair = ec.genKeyPair();
    return {
        privateKey: keyPair.getPrivate('hex'),
        publicKey: keyPair.getPublic('hex')
    };
};

/**
 * Sign a message with private key
 * @param {string} message - Message to sign
 * @param {string} privateKeyHex - Private key in hex format
 * @returns {Object} - { signature: string, message: string }
 */
export const signMessage = (message, privateKeyHex) => {
    try {
        // Hash the message
        const messageHash = sha256Hash(message);
        
        // Create key pair from private key
        const keyPair = ec.keyFromPrivate(privateKeyHex, 'hex');
        
        // Sign the hash
        const signature = keyPair.sign(messageHash);
        
        // Convert signature to DER format
        const derSignature = signature.toDER('hex');
        
        return {
            signature: derSignature,
            message: message,
            messageHash: messageHash
        };
    } catch (error) {
        throw new Error(`Signing failed: ${error.message}`);
    }
};

/**
 * Verify a signature with public key
 * @param {string} message - Original message
 * @param {string} signatureHex - Signature in hex format
 * @param {string} publicKeyHex - Public key in hex format
 * @returns {Object} - { isValid: boolean, message: string }
 */
export const verifySignature = (message, signatureHex, publicKeyHex) => {
    try {
        // Hash the message
        const messageHash = sha256Hash(message);
        
        // Create key pair from public key
        const keyPair = ec.keyFromPublic(publicKeyHex, 'hex');
        
        // Verify the signature
        const isValid = keyPair.verify(messageHash, signatureHex);
        
        return {
            isValid: isValid,
            message: message,
            messageHash: messageHash
        };
    } catch (error) {
        return {
            isValid: false,
            error: `Verification failed: ${error.message}`
        };
    }
};

/**
 * Validate if a string is a valid hexadecimal
 * @param {string} hexString - String to validate
 * @returns {boolean}
 */
export const isValidHex = (hexString) => {
    return /^[0-9a-fA-F]+$/.test(hexString);
};

/**
 * Format key for better display
 * @param {string} key - Key string
 * @param {number} chunkSize - Size of each chunk
 * @returns {string} - Formatted key
 */
export const formatKey = (key, chunkSize = 64) => {
    if (!key) return '';
    return key.match(new RegExp(`.{1,${chunkSize}}`, 'g')).join('\n');
};