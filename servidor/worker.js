// BIS: lembra-se do telemóvel. Responde só em gamesbis.com/api/passe e guarda o código do passe num cookie do próprio site,
// que o navegador não apaga ao fim de uma semana como faz com a memória das páginas. Não guarda nem regista mais nada.
const NOME = 'bis_passe', BOM = /^(?:[A-Z2-9]{11,14}|nao)$/, ANO = 400 * 86400;
const cookie = (v, t) => `${NOME}=${v}; Path=/api/; Max-Age=${t}; HttpOnly; Secure; SameSite=Strict`;
const diz = (o, s = 200, c) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...(c && { 'Set-Cookie': c }) } });
export default {
  async fetch(req) {
    const u = new URL(req.url);
    if (u.pathname !== '/api/passe') return diz({ erro: 'nada' }, 404);
    // só as páginas do próprio site podem perguntar
    if (req.headers.get('X-Bis') !== '1' || !['same-origin', null].includes(req.headers.get('Sec-Fetch-Site'))) return diz({ erro: 'origem' }, 403);
    if (req.method === 'GET') {
      const v = (req.headers.get('Cookie') || '').split(/;\s*/).find(x => x.startsWith(NOME + '='))?.slice(NOME.length + 1);
      return v && BOM.test(v) ? diz({ c: v }, 200, cookie(v, ANO)) : diz({ c: null });
    }
    if (req.method === 'POST') {
      if (+(req.headers.get('Content-Length') || 0) > 100) return diz({ erro: 'dados' }, 400);
      const v = (await req.text()).trim();
      return BOM.test(v) ? diz({ c: v }, 200, cookie(v, ANO)) : diz({ erro: 'dados' }, 400);
    }
    return diz({ erro: 'metodo' }, 405);
  },
};
