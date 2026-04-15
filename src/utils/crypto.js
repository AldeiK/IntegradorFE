// Función para cifrar usando el método Vigenère
function vigenereEncrypt(text, key) {
  let result = '';
  let keyIndex = 0;
  for (let i = 0; i < text.length; i++) {
    let char = text[i];
    if (char.match(/[a-z]/i)) {
      let base = char === char.toUpperCase() ? 65 : 97;
      let keyChar = key[keyIndex % key.length].toLowerCase();
      let shift = keyChar.charCodeAt(0) - 97;
      let encrypted = String.fromCharCode(((char.charCodeAt(0) - base + shift) % 26) + base);
      result += encrypted;
      keyIndex++;
    } else {
      result += char; // Dejar números, símbolos, etc. sin cifrar
    }
  }
  return result;
}

// Función para descifrar (por si se necesita en el frontend, pero principalmente para el backend)
function vigenereDecrypt(text, key) {
  let result = '';
  let keyIndex = 0;
  for (let i = 0; i < text.length; i++) {
    let char = text[i];
    if (char.match(/[a-z]/i)) {
      let base = char === char.toUpperCase() ? 65 : 97;
      let keyChar = key[keyIndex % key.length].toLowerCase();
      let shift = keyChar.charCodeAt(0) - 97;
      let decrypted = String.fromCharCode(((char.charCodeAt(0) - base - shift + 26) % 26) + base);
      result += decrypted;
      keyIndex++;
    } else {
      result += char;
    }
  }
  return result;
}

const KEY = 'clavefija'; // Clave fija para el cifrado

export { vigenereEncrypt, vigenereDecrypt, KEY };