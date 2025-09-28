import CryptoJS from 'crypto-js';

/**
 * Hash a message using SHA-256
 * @param {string} message - The message to hash
 * @returns {string} - Hexadecimal hash string
 */
export const sha256Hash = (message) => {
    return CryptoJS.SHA256(message).toString(CryptoJS.enc.Hex);
};

/**
 * Convert hexadecimal string to Uint8Array
 * @param {string} hexString - Hexadecimal string
 * @returns {Uint8Array}
 */
export const hexToBytes = (hexString) => {
    const bytes = new Uint8Array(hexString.length / 2);
    for (let i = 0; i < hexString.length; i += 2) {
        bytes[i / 2] = parseInt(hexString.substr(i, 2), 16);
    }
    return bytes;
};

/**
 * Convert Uint8Array to hexadecimal string
 * @param {Uint8Array} bytes - Byte array
 * @returns {string} - Hexadecimal string
 */
export const bytesToHex = (bytes) => {
    return Array.from(bytes)
        .map(b => b.toString(16).padStart(2, '0'))
        .join('');
};

/**
 * Generate a random message for demonstration
 * @returns {string} - Random message
 */
export const generateRandomMessage = () => {
    const messages = [
        "Hello, Blockchain World!",
        "Digital Signature Verification",
        "ECDSA Demo Message",
        "Web3 Security Example",
        "Cryptographic Signature Test"
    ];
    return messages[Math.floor(Math.random() * messages.length)];
};