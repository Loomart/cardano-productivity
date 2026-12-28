/**
 * Esta función es el "escudo" de tu aplicación. 
 * Resuelve el problema de si 'address' es una función o un string,
 * evitando que la app explote en el Dashboard o en los componentes.
 */
type WalletLike = { address?: string | (() => string | Promise<string>) };

export async function getSafeAddress(wallet: unknown): Promise<string | null> {
  if (!wallet) return null;
  try {
    // Verificamos si address es una función (versiones viejas/ciertas configs)
    // o un string (versiones nuevas de MeshJS)
    const raw = (wallet as { address?: unknown }).address;
    const address = typeof raw === "function" ? await raw() : raw;

    return typeof address === "string" && address ? address : null;
  } catch (error) {
    console.error("Error crítico al recuperar la dirección:", error);
    return null;
  }
}
