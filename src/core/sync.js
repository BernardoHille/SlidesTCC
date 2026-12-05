/**
 * Sincronização entre a janela da apresentação e a do apresentador.
 * Envia cada mensagem por BroadcastChannel e por localStorage (evento `storage`);
 * o receptor descarta duplicatas pelo identificador da mensagem. Assim, se um dos
 * mecanismos não funcionar (p. ex., restrições de origem em file://), o outro cobre.
 * Nenhum dado sai do computador.
 */
const CHANNEL = 'tcc-defesa-deck';
const KEY = 'tcc-defesa-deck:msg';

export function createSync(onMessage) {
  const id = Math.random().toString(36).slice(2);
  let seq = 0;
  const seen = new Set();
  const receive = (msg) => {
    if (!msg || msg.from === id || seen.has(msg.mid)) return;
    seen.add(msg.mid);
    if (seen.size > 400) seen.delete(seen.values().next().value);
    onMessage(msg);
  };

  let bc = null;
  try {
    bc = new BroadcastChannel(CHANNEL);
    bc.onmessage = (e) => receive(e.data);
  } catch {
    bc = null;
  }
  const onStorage = (e) => {
    if (e.key !== KEY || !e.newValue) return;
    try {
      receive(JSON.parse(e.newValue));
    } catch {
      /* ignora */
    }
  };
  window.addEventListener('storage', onStorage);

  return {
    id,
    send(msg) {
      const full = { ...msg, from: id, mid: `${id}:${++seq}`, t: Date.now() };
      try {
        bc && bc.postMessage(full);
      } catch {
        /* ignora */
      }
      try {
        localStorage.setItem(KEY, JSON.stringify(full));
      } catch {
        /* armazenamento indisponível */
      }
    },
    close() {
      bc && bc.close();
      window.removeEventListener('storage', onStorage);
    },
  };
}
