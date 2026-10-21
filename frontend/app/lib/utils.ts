/**
 * Esta función es el "escudo" de tu aplicación. 
 * Resuelve el problema de si 'address' es una función o un string,
 * evitando que la app explote en el Dashboard o en los componentes.
 */
export async function getSafeAddress(wallet: any): Promise<string | null> {
  if (!wallet) return null;
  try {
    // Verificamos si address es una función (versiones viejas/ciertas configs) 
    // o un string (versiones nuevas de MeshJS)
    const address = typeof wallet.address === 'function' 
      ? await wallet.address() 
      : wallet.address;
    
    return address || null;
  } catch (error) {
    console.error("Error crítico al recuperar la dirección:", error);
    return null;
  }
}
