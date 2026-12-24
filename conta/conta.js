/*
 * Página que os e-mails do AFK Summons abrem.
 *   conta.html?tipo=email&t=HASH         conta nova: confirma o e-mail
 *   conta.html?tipo=email_change&t=HASH  convidado que ligou um e-mail: confirma e cria a senha
 *   conta.html?tipo=recovery&t=HASH      esqueceu a senha: cria uma nova
 * O código do link só é gasto aqui (na troca de senha, só ao salvar), então programas que abrem links
 * sozinhos não estragam o pedido. A chave abaixo é a publicável, a mesma que vai dentro do aplicativo.
 */
(() => {
  'use strict';
  const SERVIDOR = 'https://tmhjvxugllatupivwcvk.supabase.co/auth/v1/';
  const CHAVE = 'sb_publishable_1LYG6jB-8ZpXMdkdAI0NcQ_lAmjhBWX';
  const JOGO = 'com.gfagames.gfidlerpg://auth';

  const T = {
    pt: {
      titulo: 'Conta — AFK Summons: Idle RPG', priv: 'Política de privacidade',
      espera: 'Confirmando seu e-mail…',
      okT: 'E-mail confirmado!', okCel: 'Sua conta está pronta. Toque no botão para entrar no jogo.',
      okPc: 'Sua conta está pronta. No celular, volte ao AFK Summons, toque em “Ir para o Login” e entre com o seu e-mail e a sua senha.',
      entrar: 'Entrar no jogo', okDica: 'Se o jogo não abrir, volte a ele, toque em “Ir para o Login” e entre com o e-mail e a senha que você criou.',
      ligT: 'E-mail confirmado!', lig: 'Agora crie a senha da sua conta. Seu progresso continua igual.',
      protT: 'Conta protegida!', protCel: 'Toque no botão para voltar ao jogo de onde parou.', protPc: 'Pode voltar ao jogo no celular. Se ele pedir, entre com o seu e-mail e a senha que você criou.',
      voltar: 'Voltar ao jogo',
      senT: 'Crie uma nova senha', sen: 'Use pelo menos 8 caracteres, com letras e números.',
      nova: 'Nova senha', repita: 'Repita a senha', salvar: 'Salvar senha', salvando: 'Salvando…',
      curta: 'A senha precisa ter pelo menos 8 caracteres.', longa: 'A senha pode ter no máximo 72 caracteres.', fraca: 'Use letras e números na senha.',
      difere: 'As duas senhas não são iguais.', igual: 'A nova senha precisa ser diferente da atual.', facil: 'Essa senha é fácil de adivinhar. Escolha outra.',
      trocT: 'Senha trocada!', trocCel: 'Toque no botão para entrar no jogo com a sua conta.', trocPc: 'No celular, abra o AFK Summons e entre com o seu e-mail e a nova senha.',
      trocDica: 'Se o jogo não abrir, abra você mesmo e entre com o seu e-mail e a nova senha.',
      velT: 'Este link não vale mais', vel: 'Cada link funciona uma vez só e tem prazo curto. Se você já confirmou, é só entrar no jogo com o seu e-mail e a sua senha.',
      velDica: 'Se não confirmou, peça outro link dentro do jogo.',
      redT: 'Sem conexão com o servidor', red: 'Confira a internet e tente de novo.', deNovo: 'Tentar de novo',
      muitasT: 'Espere um pouco', muitas: 'Foram muitas tentativas seguidas. Aguarde alguns minutos e tente de novo.',
      nadaT: 'Contas do AFK Summons', nada: 'Abra esta página pelo link que chega no seu e-mail quando você cria a conta ou pede uma nova senha.',
    },
    en: {
      titulo: 'Account — AFK Summons: Idle RPG', priv: 'Privacy policy',
      espera: 'Confirming your email…',
      okT: 'Email confirmed!', okCel: 'Your account is ready. Tap the button to enter the game.',
      okPc: 'Your account is ready. On your phone, go back to AFK Summons, tap “Go to Sign-in” and sign in with your email and password.',
      entrar: 'Enter the game', okDica: 'If the game doesn’t open, go back to it, tap “Go to Sign-in” and sign in with the email and password you created.',
      ligT: 'Email confirmed!', lig: 'Now create the password for your account. Your progress stays the same.',
      protT: 'Account protected!', protCel: 'Tap the button to go back to the game right where you left off.', protPc: 'You can go back to the game on your phone. If it asks, sign in with your email and the password you created.',
      voltar: 'Back to the game',
      senT: 'Create a new password', sen: 'Use at least 8 characters, with letters and numbers.',
      nova: 'New password', repita: 'Repeat the password', salvar: 'Save password', salvando: 'Saving…',
      curta: 'The password needs at least 8 characters.', longa: 'The password can have up to 72 characters.', fraca: 'Use letters and numbers in the password.',
      difere: 'The two passwords don’t match.', igual: 'The new password must be different from the current one.', facil: 'That password is easy to guess. Choose another one.',
      trocT: 'Password changed!', trocCel: 'Tap the button to enter the game with your account.', trocPc: 'On your phone, open AFK Summons and sign in with your email and new password.',
      trocDica: 'If the game doesn’t open, open it yourself and sign in with your email and new password.',
      velT: 'This link is no longer valid', vel: 'Each link works only once and expires quickly. If you already confirmed, just sign in to the game with your email and password.',
      velDica: 'If you haven’t confirmed yet, ask for a new link inside the game.',
      redT: 'No connection to the server', red: 'Check your internet and try again.', deNovo: 'Try again',
      muitasT: 'Wait a moment', muitas: 'Too many attempts in a row. Wait a few minutes and try again.',
      nadaT: 'AFK Summons accounts', nada: 'Open this page from the link we send to your email when you create your account or ask for a new password.',
    },
  };

  const q = new URLSearchParams(location.search), h = new URLSearchParams(location.hash.slice(1));
  const token = q.get('t') || '', tipo = q.get('tipo') || h.get('type') || '';
  const pt = !/^en\b/i.test(q.get('l') || '') && /^pt\b/i.test(q.get('l') || navigator.language || 'pt');
  const t = pt ? T.pt : T.en, android = /Android/i.test(navigator.userAgent);
  const corpo = document.getElementById('corpo');
  document.documentElement.lang = pt ? 'pt-BR' : 'en'; document.title = t.titulo; document.getElementById('priv').textContent = t.priv;
  if (!pt) document.getElementById('priv').href = 'gf-idle-rpg-privacidade.html#en';
  // o código do link sai da barra de endereço e do histórico
  if (location.search || location.hash) history.replaceState(null, '', location.pathname);

  const no = (nome, texto, mais) => Object.assign(document.createElement(nome), texto === undefined ? {} : { textContent: texto }, mais || {});
  const mostra = (...itens) => { corpo.replaceChildren(...itens.filter(Boolean)); };

  async function pede(caminho, metodo, dados, sessao) {
    let r;
    try {
      r = await fetch(SERVIDOR + caminho, { method: metodo, cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer',
        headers: { apikey: CHAVE, 'Content-Type': 'application/json', ...(sessao ? { Authorization: 'Bearer ' + sessao } : {}) }, body: dados ? JSON.stringify(dados) : undefined });
    } catch { throw { codigo: 'rede' }; }
    const j = await r.json().catch(() => ({}));
    if (r.ok) return j;
    throw { codigo: r.status >= 500 ? 'rede' : r.status === 429 ? 'muitas' : String(j.error_code || j.code || r.status) };
  }

  /** Encerra só a sessão criada nesta página; a do jogo continua. */
  const encerra = (s) => { if (s && s.access_token) pede('logout?scope=local', 'POST', null, s.access_token).catch(() => undefined); };

  /** Botão que abre o jogo já com a conta (só no Android). Em outro aparelho a sessão desta página não serve para nada. */
  function entrar(s, rotulo) {
    if (!s || !s.access_token || !s.refresh_token) return null;
    if (!android) { encerra(s); return null; }
    return no('a', rotulo || t.entrar, { className: 'bt', href: `${JOGO}#${new URLSearchParams({ access_token: s.access_token, refresh_token: s.refresh_token, expires_in: s.expires_in || 3600, token_type: 'bearer', type: 'signup' })}` });
  }
  const pronto = (titulo, cel, pc, dica, s, rotulo) => { const b = entrar(s, rotulo); mostra(no('h1', titulo), no('p', b ? cel : pc), b, b && no('p', dica, { className: 'dica' })); };

  function falhou(e, denovo) {
    if (e.codigo === 'rede' || e.codigo === 'muitas') {
      const b = no('button', t.deNovo, { className: 'bt', type: 'button', onclick: denovo });
      mostra(no('h1', e.codigo === 'rede' ? t.redT : t.muitasT), no('p', e.codigo === 'rede' ? t.red : t.muitas), b);
    } else mostra(no('h1', t.velT), no('p', t.vel), no('p', t.velDica, { className: 'dica' }));
  }

  async function confirma() {
    const b = no('div', undefined, { className: 'barra' }); b.append(no('i'));
    mostra(no('h1', t.espera), b);
    try {
      const s = await pede('verify', 'POST', { type: tipo === 'signup' ? 'email' : tipo, token_hash: token });
      if (tipo === 'email_change' && s.access_token) trocaSenha(s, true);
      else pronto(t.okT, t.okCel, t.okPc, t.okDica, s);
    } catch (e) { falhou(e, confirma); }
  }

  /** `ligar`: o e-mail acabou de ser confirmado e a conta ainda não tem senha. Sem isso é a troca de senha esquecida. */
  function trocaSenha(sessao, ligar) {
    const f = no('form', undefined, { noValidate: true }), aviso = no('p', '', { className: 'aviso', hidden: true });
    aviso.setAttribute('role', 'alert');
    const campo = (nome, rotulo) => { const l = no('label', rotulo), i = no('input', undefined, { type: 'password', name: nome, autocomplete: 'new-password', maxLength: 100, required: true }); l.append(i); return [l, i]; };
    const [l1, a] = campo('nova', t.nova), [l2, b] = campo('repita', t.repita), bt = no('button', t.salvar, { className: 'bt', type: 'submit' });
    const diz = (m, onde) => { aviso.textContent = m; aviso.hidden = !m; if (onde) onde.focus(); };
    f.append(aviso, l1, l2, bt);
    f.addEventListener('submit', async (ev) => {
      ev.preventDefault(); diz('');
      const s = a.value;
      if (s.length < 8) return diz(t.curta, a);
      if (s.length > 72) return diz(t.longa, a);
      if (!/[A-Za-z]/.test(s) || !/\d/.test(s)) return diz(t.fraca, a);
      if (s !== b.value) return diz(t.difere, b);
      bt.disabled = true; bt.textContent = t.salvando;
      try {
        if (!sessao) sessao = await pede('verify', 'POST', { type: 'recovery', token_hash: token });
        await pede('user', 'PUT', { password: s }, sessao.access_token);
        if (ligar) pronto(t.protT, t.protCel, t.protPc, t.trocDica, sessao, t.voltar);
        else pronto(t.trocT, t.trocCel, t.trocPc, t.trocDica, sessao);
      } catch (e) {
        bt.disabled = false; bt.textContent = t.salvar;
        if (e.codigo === 'same_password') diz(t.igual, a);
        else if (e.codigo === 'weak_password') diz(t.facil, a);
        else if (e.codigo === 'rede') diz(`${t.redT}. ${t.red}`);
        else if (e.codigo === 'muitas') diz(t.muitas);
        else falhou(e);
      }
    });
    mostra(no('h1', ligar ? t.ligT : t.senT), no('p', ligar ? `${t.lig} ${t.sen}` : t.sen), f); a.focus({ preventScroll: true });
  }

  const daVolta = h.get('access_token') ? { access_token: h.get('access_token'), refresh_token: h.get('refresh_token') } : null; // link padrão do Supabase, sem passar pelo nosso e-mail
  if (h.get('error') || h.get('error_code')) falhou({ codigo: 'velho' });
  else if (tipo === 'recovery' && (token || daVolta)) trocaSenha(daVolta);
  else if (daVolta) pronto(t.okT, t.okCel, t.okPc, t.okDica, daVolta);
  else if (token && ['email', 'signup', 'email_change'].includes(tipo)) confirma();
  else mostra(no('h1', t.nadaT), no('p', t.nada));
})();
