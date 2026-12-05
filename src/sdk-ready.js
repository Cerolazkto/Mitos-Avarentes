// Pure SDK handshake helpers, so startup can be tested without the real SDK.
export function waitForReady(obr, timeoutMs = 25000) {
  if (!obr.isAvailable) return Promise.reject(new Error('SDK indisponível neste iframe. Abra a extensão pelo Owlbear.'));
  if (obr.isReady) return Promise.resolve();
  return new Promise((resolve, reject) => {
    let settled = false, unsubscribe;
    const finish = (error) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      unsubscribe?.();
      if (error) reject(error); else resolve();
    };
    const timer = setTimeout(() => finish(obr.isReady ? undefined : new Error('SDK não respondeu em 25 segundos. Feche a extensão, recarregue a sala e abra novamente.')), timeoutMs);
    try {
      unsubscribe = obr.onReady(() => finish());
      if (settled) unsubscribe?.();
      else if (obr.isReady) finish();
    } catch (error) { finish(error); }
  });
}
export async function identifyPlayer(obr, timeoutMs = 10000) {
  let timer;
  try {
    const [id, role] = await Promise.race([
      Promise.all([obr.player.getId(), obr.player.getRole()]),
      new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('SDK pronto, mas a identificação do jogador não respondeu.')), timeoutMs); })
    ]);
    if (typeof id !== 'string' || !id || !['GM', 'PLAYER'].includes(role)) throw new Error('Identidade ou função Owlbear não confirmada.');
    return { id, role };
  } finally { clearTimeout(timer); }
}
