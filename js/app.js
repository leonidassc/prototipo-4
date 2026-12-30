// Liga tudo: endereços (#/...), desenho das telas, navegação de aplicativo, cliques e formulários.
const $ = (s, r = document) => r.querySelector(s);
const ROTAS = { '': telaHome, produtos: telaCatalogo, produto: telaProduto, campanha: telaCampanha, favoritos: telaFavoritos, carrinho: telaSacola, checkout: telaCheckout, pagamento: telaPagamento, resultado: telaResultado, acompanhar: telaAcompanhar, pedido: telaPedido, trocas: telaTrocas, privacidade: telaPrivacidade, contato: telaContato, entrar: telaEntrar, 'criar-conta': telaCriar, perfil: telaPerfil, conta: telaConta, admin: telaAdmin };
const PC = matchMedia('(min-width: 900px)'), SEM_ANIMACAO = matchMedia('(prefers-reduced-motion: reduce)');
let clicou = false; // navegação nova vai ao topo; voltar mantém a rolagem
const ir = (r, trocar) => { const h = '#/' + r; if (location.hash === h) return navegar(); clicou = true; trocar ? location.replace(h) : location.hash = h; };
function rota(hash = location.hash) {
  const [cam, qs = ''] = hash.replace(/^#\/?/, '').split('?');
  const partes = cam.split('/').map(p => { try { return decodeURIComponent(p); } catch { return p; } });
  return { cam, partes, q: Object.fromEntries(new URLSearchParams(qs)) };
}

/* ---------- Topo, abas e rodapé ---------- */
const cabecalho = (t, r) => {
  const n = verSacola().qtd, u = usuarioAtual(), cep = meuCep(), marcaLoja = `<a class="marca" href="#/"><img src="${logo()}" alt="" width="42" height="42">${esc(E.loja.nome)}</a>`;
  const pulo = '<button class="pular" data-a="pular">Pular para o conteúdo</button>';
  if (t.limpo) return `${pulo}<header class="topo limpo"><div class="larg">${marcaLoja}<a href="#/carrinho">Voltar para o carrinho</a></div></header>`; // no checkout, sem distrações
  return `${pulo}<header class="topo ${t.curto ? 'curto' : ''}"><div class="larg">${t.volta ? `<button class="redondo ico-btn so-cel" data-a="voltar" aria-label="Voltar">${icone('esq')}</button>` : ''}${marcaLoja}
  <form class="buscar" data-f="procurar" role="search"><input type="search" name="busca" id="busca" autocomplete="off" enterkeyhint="search" aria-label="Buscar produtos" placeholder="Buscar blush, base, bolsa…" value="${esc(r.q.busca || '')}"><button aria-label="Buscar">${icone('busca', 22)}</button><div id="sugestoes"></div></form>
  <button class="onde" data-a="pedir-cep">${icone('local', 22)}<span><small>${cep ? 'Enviar para' : 'Ver frete para'}</small>${cep || 'Informe seu CEP'}</span></button>
  <a class="redondo ico-btn so-tab" href="#/favoritos" aria-label="Favoritos">${icone('coracao', 24)}</a><a class="ola so-tab" href="#/conta"><small>${u ? 'Oi, ' + esc(u.nome.split(' ')[0]) : 'Entre ou cadastre-se'}</small>Minha conta</a>
  <button class="redondo sac-btn so-tab" data-alvo data-a="abrir-sacola" aria-label="Abrir carrinho, ${n} ${n === 1 ? 'item' : 'itens'}">${icone('sacola', 23)}${n ? `<b aria-hidden="true">${n}</b>` : ''}</button></div>
  <nav class="deps" aria-label="Categorias"><div class="larg"><a class="of" href="#/produtos?oferta=1">Ofertas</a>${E.categorias.filter(c => c.ativa).map(c => `<a href="#/produtos?cat=${esc(c.id)}">${esc(c.nome)}</a>`).join('')}<a href="#/acompanhar">Acompanhar pedido</a></div></nav></header>`;
};
/** Barra de baixo do celular. */
function abasApp(aba) {
  const n = verSacola().qtd, f = favoritos().length;
  const item = (id, href, i, t, q, quais) => `<a href="${href}" data-aba="${id}" ${aba === id ? 'aria-current="page"' : ''}><span class="ic" ${id === 'carrinho' ? 'data-alvo' : ''}>${icone(i, 24)}${q ? `<b>${q}<span class="so-leitor"> ${quais}</span></b>` : ''}</span>${t}</a>`;
  return `<nav class="abas-app" aria-label="Menu principal">${item('inicio', '#/', 'casa', 'Início')}${item('buscar', '#/produtos', 'busca', 'Buscar')}${item('favoritos', '#/favoritos', 'coracao', 'Favoritos', f, 'guardados')}${item('carrinho', '#/carrinho', 'sacola', 'Carrinho', n, 'no carrinho')}${item('perfil', '#/perfil', 'pessoa', 'Perfil')}</nav>`;
}
const rodape = () => `<footer class="rodape"><div class="larg"><div><p class="nome">${esc(E.loja.nome)}</p><p>${esc(E.loja.rua)}<br>${esc(E.loja.cidade)}, ${esc(E.loja.uf)}<br>${esc(E.loja.horario)}</p><p><a href="tel:+55${digitos(E.loja.telefone)}">${esc(E.loja.telefone)}</a></p><p>${linkInsta()}</p></div><nav aria-label="Ajuda"><a href="#/acompanhar">Acompanhar pedido</a><a href="#/conta">Minha conta</a><a href="#/trocas">Trocas e devoluções</a><a href="#/privacidade">Privacidade</a><a href="#/contato">Contato</a></nav></div><div class="larg fim"><p>Protótipo: nenhuma compra é real. Preços, promoções e estoque são de exemplo.</p><a href="#/admin">Painel da dona</a><button data-a="reiniciar">Reiniciar demonstração</button></div></footer>`;

/* ---------- Desenho ---------- */
let atras = '#/'; // tela que fica atrás do produto, no celular
const produtoAberto = () => { const [a, id] = rota().partes; return a === 'produto' && !PC.matches && naLoja(produto(id)) ? id : ''; };
function desenhar() {
  const pid = produtoAberto(); if (pid && atras.startsWith('#/produto/')) atras = '#/';
  const r = pid ? rota(atras) : rota(), [a, b, c] = r.partes;
  const ativo = document.activeElement, seletor = ativo?.dataset?.a ? `[data-a="${ativo.dataset.a}"]` + ['id', 'vid', 'item'].filter(k => ativo.dataset[k]).map(k => `[data-${k}="${CSS.escape(ativo.dataset[k])}"]`).join('') : ativo?.dataset?.m ? `[data-m="${ativo.dataset.m}"]:checked` : '';
  const rotulo = ativo?.getAttribute?.('aria-label'), dentro = ativo?.closest?.('dialog')?.id;
  const rolagem = [...document.querySelectorAll('.trilho, .chips')].map(x => [x.id, x.scrollLeft]);
  const t = (Object.hasOwn(ROTAS, a) ? ROTAS[a] : telaNada)(b, r.q, c), tp = pid ? telaProduto(pid) : t;
  document.title = `${tp.titulo} | ${E.loja.nome}`; $('link[rel=icon]').href = E.loja.logo || 'img/logo.png';
  $('#app').className = t.nu ? '' : 'loja' + (a ? '' : ' inicio') + (t.limpo ? '' : ' com-abas');
  $('#app').innerHTML = t.nu ? t.html : `${cabecalho(t, r)}<main id="conteudo" tabindex="-1">${t.html}</main>${rodape()}${t.limpo ? '' : abasApp(a ? t.aba : 'inicio')}`;
  desenharFolha(pid, tp);
  rolagem.forEach(([id, x]) => { const e = id && document.getElementById(id); if (e && x) e.scrollLeft = x; });
  document.querySelectorAll('.chips [aria-current]').forEach(x => { const n = x.parentElement; if (x.offsetLeft < n.scrollLeft || x.offsetLeft + x.offsetWidth > n.scrollLeft + n.clientWidth) n.scrollLeft = x.offsetLeft - 60; });
  if ($('#sacola').open) $('#sacola').innerHTML = gavetaSacola();
  if (seletor) { // devolve o foco para o mesmo botão
    const l = [...(dentro ? $('#' + dentro) : document).querySelectorAll(seletor)];
    (l.find(x => x.getAttribute('aria-label') === rotulo && !x.disabled) || l.find(x => !x.disabled))?.focus({ preventScroll: true });
  }
}
/** No celular, o produto sobe de baixo, por cima da tela em que a pessoa estava. */
function desenharFolha(pid, t) {
  const d = $('#folha');
  if (!pid) { if (d.open) d.close(); d.innerHTML = ''; return; }
  const n = verSacola().qtd, y = d.dataset.id === pid && d.open ? $('.folha-corpo', d)?.scrollTop || 0 : 0;
  d.dataset.id = pid; d.setAttribute('aria-label', t.titulo);
  d.innerHTML = `<header><button class="redondo" data-a="fechar-folha" aria-label="Fechar produto">${icone('fechar')}</button><strong>${esc(categoria(produto(pid).cat).nome)}</strong><button class="redondo sac-btn" data-alvo data-a="abrir-sacola" aria-label="Abrir carrinho, ${n} ${n === 1 ? 'item' : 'itens'}">${icone('sacola', 23)}${n ? `<b aria-hidden="true">${n}</b>` : ''}</button></header><div class="folha-corpo">${t.html}</div>${t.fixo ? `<footer>${t.fixo}</footer>` : ''}`;
  if (!d.open) d.showModal();
  $('.folha-corpo', d).scrollTop = y;
}
// history.state.f conta quantos produtos foram abertos em sequência, para o X fechar todos de uma vez.
function fecharFolha() { const f = history.state?.f || 0; if (f > 0) history.go(-f); else ir(atras.replace(/^#\/?/, ''), true); }
let anterior = null, passos = 0, f = 0;
const rolou = {};
function navegar() {
  const r = rota(), aqui = location.hash || '#/', novo = clicou; clicou = false;
  document.querySelectorAll('dialog[open]:not(#folha)').forEach(d => d.close());
  if (novo) passos++; else if (anterior !== null) passos = Math.max(0, passos - 1);
  if (r.partes[0] !== 'produto') escolha.id = ''; else if (naLoja(produto(r.partes[1]))) marcarVisto(r.partes[1]);
  const pid = produtoAberto(), eraFolha = $('#folha').open;
  f = !pid ? 0 : novo ? (anterior !== null ? (eraFolha ? f : 0) + 1 : 0) : history.state?.f || 0;
  if (pid) history.replaceState({ f }, '');
  const mesmaTela = eraFolha && !pid && aqui === atras; // só fechou o produto
  if (!pid) atras = aqui;
  logoNovo = '';
  desenhar();
  if (!pid && !mesmaTela && anterior !== null) {
    scrollTo(0, novo ? 0 : rolou[aqui] || 0);
    const m = $('#conteudo'); m?.focus({ preventScroll: true });
    if (anterior !== r.cam) m?.classList.add('entra');
  }
  if (pid) $('#folha [data-a="fechar-folha"]').focus({ preventScroll: true });
  anterior = r.cam;
}
function voltar() { if (passos > 0) history.back(); else ir(rota().partes[0] === 'conta' ? 'perfil' : ''); }

let relogio;
const AVISO = $('#aviso');
function avisar(t, link) {
  const a = AVISO; ([...document.querySelectorAll('dialog[open]')].pop() || document.body).append(a); // dentro da janela aberta, para o link funcionar
  a.innerHTML = `<span>${esc(t)}</span>${link ? `<a href="#/${link[0]}">${link[1]}</a>` : ''}`;
  try { a.hidePopover(); a.showPopover(); } catch { /* navegador antigo */ } // reabrir deixa o aviso acima de qualquer janela
  a.classList.add('ver'); clearTimeout(relogio); relogio = setTimeout(() => { a.classList.remove('ver'); try { a.hidePopover(); } catch { /* já fechado */ } }, 3500);
}
function abrir(id, html) {
  const d = $('#' + id); d.innerHTML = html; if (!d.open) d.showModal();
  if (AVISO.classList.contains('ver')) try { AVISO.hidePopover(); if (id === 'sacola') { d.append(AVISO); AVISO.showPopover(); } } catch { /* navegador antigo */ }
}
/** Janela dos formulários do painel: sobe de baixo no celular e abre no meio no computador. */
function abrirPainel(titulo, html) { abrir('painel', `<header><h2 id="painel-titulo" tabindex="-1">${titulo}</h2><button class="redondo" data-a="fechar" aria-label="Fechar">${icone('fechar')}</button></header><div class="corpo">${html}</div>`); $('#painel .corpo').scrollTop = 0; $('#painel-titulo').focus(); }
/** Pergunta antes de algo importante. Devolve null se a pessoa desistir. */
function perguntar({ titulo, texto, sim, marcar }) {
  return new Promise(ok => {
    const d = $('#modal');
    abrir('modal', `<h2 id="modal-titulo">${titulo}</h2><p>${texto}</p>${marcar ? `<label class="marcar"><input type="checkbox" id="modal-marcar"> ${marcar}</label>` : ''}<button class="btn" value="s">${sim}</button><button class="btn claro" value="n">Não, voltar</button>`);
    let r = null;
    d.querySelectorAll('button').forEach(b => { b.onclick = () => { if (b.value === 's') r = { marcado: !!$('#modal-marcar')?.checked }; d.close(); }; });
    d.addEventListener('close', () => ok(r), { once: true });
  });
}

/** O produto "pula" até a sacola. */
async function pular(origem) {
  const naFolha = $('#folha').open, acharAlvo = () => [...(naFolha ? $('#folha') : document).querySelectorAll('[data-alvo]')].find(x => x.offsetParent || x.getClientRects().length), alvo = acharAlvo();
  if (!origem || !alvo || SEM_ANIMACAO.matches) return;
  const f = origem.getBoundingClientRect(), g = origem.cloneNode(true); g.removeAttribute('id');
  Object.assign(g.style, { position: 'fixed', left: f.left + 'px', top: f.top + 'px', width: f.width + 'px', height: f.height + 'px', margin: 0, zIndex: 50, pointerEvents: 'none' });
  (naFolha ? $('#folha') : document.body).append(g);
  if (naFolha) g.dataset.voo = '';
  const t = alvo.getBoundingClientRect(), x = t.left + t.width / 2 - f.left - f.width / 2, y = t.top + t.height / 2 - f.top - f.height / 2;
  try { await new Promise(requestAnimationFrame); if (!g.isConnected) (naFolha ? $('#folha') : document.body).append(g); await g.animate([{ transform: 'none' }, { transform: `translate(${x * .35}px,${y * .35 - 50}px) scale(.7) rotate(-14deg)`, offset: .45 }, { transform: `translate(${x}px,${y}px) scale(.08) rotate(20deg)` }], { duration: 560, easing: 'ease-in-out' }).finished; } finally { g.remove(); }
  acharAlvo()?.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.35) rotate(-10deg)' }, { transform: 'scale(1)' }], 260);
}
async function comprar(pid, vid, qtd, origem) {
  const voo = pular(origem); // copia o desenho antes de a tela ser refeita
  if (!porNaSacola(pid, vid, qtd)) return avisar('Não há mais peças disponíveis.');
  if (PC.matches) { avisar(`${produto(pid).nome} foi para o carrinho.`); await voo; abrir('sacola', gavetaSacola()); } else { await voo; avisar('Foi para o carrinho.', ['carrinho', 'Ver carrinho']); }
}

/* ---------- Cliques ---------- */
const ACOES = {
  pular: () => $('#conteudo').focus(), 'abrir-sacola': () => PC.matches ? abrir('sacola', gavetaSacola()) : ir('carrinho'), voltar, 'fechar-folha': fecharFolha, 'fechar-filtro': () => { $('.filtros details').open = false; scrollTo(0, 0); }, 'tirar-cupom': () => usarCupom(''), fechar: el => el.closest('dialog').close(),
  fav: el => alternarFavorito(el.dataset.id),
  rapido: el => { // com mais de uma opção, pergunta qual antes de pôr no carrinho
    const p = produto(el.dataset.id), op = p.vars.filter(v => cabe(p, v)), arte = $('.arte', el.closest('.cartao, li')); if (el.closest('#sacola')) return void (op.length === 1 && p.vars.length === 1 ? porNaSacola(p.id, op[0].id, 1) : ir('produto/' + p.id));
    if (!op.length) return avisar('Todas as peças disponíveis já estão no seu carrinho.');
    if (p.vars.length === 1) return comprar(p.id, op[0].id, 1, arte);
    abrir('modal', `<h2 id="modal-titulo">${esc(p.nome)}</h2><p>Escolha: ${esc(p.rotulo.toLowerCase())}</p><div class="escolher">${op.map(v => `<button class="btn claro" data-v="${v.id}">${v.tom ? `<i style="background:${esc(v.tom)}"></i>` : ''}<span>${esc(v.nome)}</span><strong>${reais(valor(p, v))}</strong></button>`).join('')}</div><button class="link" data-a="fechar">Agora não</button>`);
    $('#modal').querySelectorAll('[data-v]').forEach(b => { b.onclick = () => { $('#modal').close(); comprar(p.id, b.dataset.v, 1, arte?.isConnected ? arte : null); }; });
  },
  'comprar-ja': () => { const { id, vid, qtd } = escolha; escolha.qtd = 1; if (porNaSacola(id, vid, qtd)) ir('checkout/contato'); },
  junto: el => { let n = 0; el.dataset.v.split(',').forEach(x => { const [pid, vid] = x.split('.'); n += porNaSacola(pid, vid, 1); }); avisar(n ? 'Produtos no carrinho.' : 'Estes produtos já estão no seu carrinho.', PC.matches ? null : ['carrinho', 'Ver carrinho']); if (PC.matches) abrir('sacola', gavetaSacola()); },
  rolar: el => { const r = $('#r-' + el.dataset.id); r.scrollBy({ left: el.dataset.v * r.clientWidth * .8, behavior: SEM_ANIMACAO.matches ? 'auto' : 'smooth' }); },
  'pedir-cep': () => { abrir('modal', `<h2 id="modal-titulo">Para onde vamos enviar?</h2><p>Com o CEP, você vê o frete e o prazo em cada produto.</p>${formCep().replaceAll('cep-frete', 'cep-topo').replace('Calcular frete', 'Seu CEP')}<button class="link" data-a="fechar">Agora não</button>`); $('#cep-topo').focus(); },
  por: () => { const { id, vid, qtd } = escolha; escolha.qtd = 1; comprar(id, vid, qtd, $('#arte')); },
  vista: el => { escolha.vista = +el.dataset.v; desenhar(); $(`[data-a="vista"][data-v="${el.dataset.v}"]`)?.focus({ preventScroll: true }); },
  qtd: el => { escolha.qtd = +el.dataset.v; desenhar(); },
  'sac-qtd': el => mudarQtd(el.dataset.id, el.dataset.vid, +el.dataset.v),
  'usar-end': el => { const { id, ...a } = usuarioAtual().enderecos.find(x => x.id === el.dataset.id); salvarCk({ ...lerCk(), endereco: a }); ir('checkout/entrega'); },
  confirmar: () => {
    const k = lerCk(), opcao = opcoesCk(k).find(o => o.id === k.opcao);
    if (passoMax(k) < 3) return ir('checkout/contato');
    const r = confirmarPedido({ contato: k.contato, endereco: k.endereco, opcao });
    if (r.erro) return void ($('#erro-form').textContent = r.erro);
    localStorage.removeItem('cheguei4:checkout'); metodo = 'pix'; ir('pagamento/' + r.codigo, true);
  },
  pagar: el => { pagar(el.dataset.id, metodo, el.dataset.v); ir('resultado/' + el.dataset.id, true); },
  'cli-cancelar': async el => { if (await perguntar({ titulo: 'Cancelar o pedido?', texto: 'Os produtos deixam de ficar reservados para você.', sim: 'Sim, cancelar' })) { const r = cancelar(el.dataset.id, true); avisar(r.erro || 'Pedido cancelado.'); } },
  'de-novo': el => {
    const o = acharPedido(el.dataset.id); let faltou = 0;
    o.itens.forEach(i => { if (porNaSacola(i.pid, i.vid, i.qtd) < i.qtd) faltou++; });
    if (faltou) avisar(faltou === o.itens.length ? 'Estes produtos não estão disponíveis na quantidade do pedido.' : 'Alguns produtos não estão disponíveis na quantidade do pedido.');
    if (PC.matches) abrir('sacola', gavetaSacola()); else ir('carrinho');
  },
  'apagar-end': async el => { if (await perguntar({ titulo: 'Remover endereço?', texto: 'Os pedidos já feitos não mudam.', sim: 'Sim, remover' })) mudar(() => { const u = usuarioAtual(); u.enderecos = u.enderecos.filter(a => a.id !== el.dataset.id); }); },
  sair: el => { sair(el.dataset.v); if (el.dataset.v === 'CLIENTE') { localStorage.removeItem('cheguei4:checkout'); ir(PC.matches ? '' : 'perfil'); } else if (rota().cam === 'admin') navegar(); else ir('admin'); },
  preencher: el => { const c = CONTAS_DEMO[el.dataset.v]; $('#c-email').value = c.email; $('#c-senha').value = c.senha; $('#c-senha').focus(); },
  reiniciar: async () => { if (await perguntar({ titulo: 'Reiniciar a demonstração?', texto: 'Pedidos, estoque, contas criadas e carrinho voltam a ser como no começo.', sim: 'Sim, reiniciar' })) { await reiniciar(); ir(''); avisar('Demonstração reiniciada.'); } },
  // painel da dona
  avancar: el => { const r = avancar(el.dataset.id); avisar(r.erro || 'Pedido atualizado: ' + nomeStatus(acharPedido(el.dataset.id)) + '.'); },
  'adm-cancelar': async el => { const pago = acharPedido(el.dataset.id).pag.status === 'aprovado'; if (await perguntar({ titulo: 'Cancelar o pedido?', texto: pago ? 'O valor será devolvido (simulação) e os produtos voltam para o estoque.' : 'Os produtos reservados voltam a ficar livres.', sim: 'Sim, cancelar' })) { const r = cancelar(el.dataset.id); avisar(r.erro || 'Pedido cancelado.'); } },
  'adm-reembolsar': async el => { const r = await perguntar({ titulo: 'Reembolsar a cliente?', texto: 'O valor será devolvido (simulação).', sim: 'Sim, reembolsar', marcar: 'Os produtos já voltaram para a loja' }); if (r) { reembolsar(el.dataset.id, r.marcado); avisar('Reembolso registrado.'); } },
  ativar: el => { mudar(() => { const p = produto(el.dataset.id); p.ativo = !p.ativo; }); const p = produto(el.dataset.id); avisar(!p.ativo ? 'Produto escondido da loja.' : naLoja(p) ? 'Produto de volta na loja.' : 'Produto ligado, mas a categoria dele está escondida.'); },
  'ativar-cat': el => { mudar(() => { const c = categoria(el.dataset.id); c.ativa = !c.ativa; }); avisar(categoria(el.dataset.id).ativa ? 'Categoria de volta na loja.' : 'Categoria e produtos dela escondidos.'); },
  'mais-adm': () => abrirPainel('Mais', maisAdm()),
  'editar-produto': el => abrirPainel(el.dataset.id ? 'Editar produto' : 'Novo produto', formProduto(el.dataset.id)), 'editar-categoria': el => abrirPainel(el.dataset.id ? 'Editar categoria' : 'Nova categoria', formCategoria(el.dataset.id)),
  'excluir-cat': el => abrirPainel('Excluir categoria', formExcluirCat(el.dataset.id)), 'so-desligar': el => { mudar(() => { categoria(el.dataset.id).ativa = false; }); $('#painel').close(); avisar('Categoria escondida da loja.'); },
  movimento: el => abrirPainel(!el.dataset.item ? { entrada: 'Entrada de mercadoria', loja: 'Venda na loja', perda: 'Perda' }[el.dataset.tipo] : el.dataset.tipo === 'entrada' ? 'Repor estoque' : 'Dar baixa', formMovimento(el.dataset)),
  'editar-campanha': el => { abrirPainel(el.dataset.id ? 'Editar campanha' : 'Nova campanha', formCampanha(el.dataset.id)); ajustarCampanha($('#painel form')); },
  'ligar-camp': el => { mudar(() => { const c = campanha(el.dataset.id); c.ativa = !c.ativa; }); const c = campanha(el.dataset.id); avisar(!c.ativa ? 'Campanha desligada. Os preços voltaram ao normal.' : { valendo: 'Campanha valendo na loja.', programada: 'Campanha programada.', encerrada: 'O prazo desta campanha já acabou. Edite a data para usar de novo.' }[situacaoCamp(c)]); },
  'excluir-camp': async el => { if (await perguntar({ titulo: 'Excluir a campanha?', texto: 'Os preços voltam ao normal. Pedidos já feitos não mudam.', sim: 'Sim, excluir' })) { excluirCampanha(el.dataset.id); avisar('Campanha excluída.'); } },
  prazo: el => { const f = el.form.elements, fim = new Date(); if (new Date(f.inicio.value) > fim) f.inicio.value = paraCampo(Date.now()); fim.setDate(fim.getDate() + +el.dataset.v); fim.setHours(23, 59, 0, 0); f.fim.value = el.dataset.v === '' ? '' : paraCampo(fim); },
  'ligar-cupom': el => mudar(e => { const c = e.cupons.find(x => x.codigo === el.dataset.id); c.ativo = !c.ativo; }),
  'ver-cliente': el => abrirPainel(esc(clientes().find(c => c.email === el.dataset.id).nome), fichaCliente(el.dataset.id)),
  'logo-original': () => { mudar(e => { e.loja.logo = ''; }); avisar('Logotipo original de volta.'); },
  'mais-var': () => { $('#vars').insertAdjacentHTML('beforeend', linhaVar()); $('#vars').lastElementChild.querySelector('input').focus(); }, 'tirar-var': el => el.closest('.var-linha').remove(),
  'tirar-foto': () => { fotoNova = ''; previaDesenho(); },
};
const previaDesenho = () => { $('#previa').innerHTML = figura({ forma: $('#c-forma').value, cor: $('#c-cor')?.value || ROSA, apoio: PRETO }); };
// Tudo que mexe no painel confere de novo se quem está usando é a dona.
const SO_DONA = new Set('avancar adm-cancelar adm-reembolsar ativar ativar-cat editar-produto editar-categoria excluir-cat so-desligar movimento editar-campanha ligar-camp excluir-camp ligar-cupom ver-cliente logo-original enviar rastreio estoque produto categoria campanha condicoes cupom-novo loja'.split(' '));
const semAcesso = nome => SO_DONA.has(nome) && !usuarioAtual('ADMIN') && (avisar('Entre no painel da dona para continuar.'), true);
document.addEventListener('click', ev => {
  if (ev.target.matches('dialog.gaveta, dialog.janela')) return ev.target.close();
  if (ev.target.id === 'folha') return fecharFolha();
  const det = $('.filtros details[open]'); if (det && !PC.matches && !ev.target.closest('.filtros')) det.open = false;
  const el = ev.target.closest('[data-a]');
  if (el) return void (semAcesso(el.dataset.a) || ACOES[el.dataset.a](el));
  const link = ev.target.closest('a[href^="#/"]'); if (!link || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
  const destino = link.getAttribute('href'), igual = destino === (location.hash || '#/');
  link.closest('dialog:not(#folha)')?.close();
  if (!igual) { clicou = true; return; }
  ev.preventDefault(); scrollTo({ top: 0, behavior: SEM_ANIMACAO.matches ? 'auto' : 'smooth' });
  if (link.dataset.aba === 'buscar') $('#busca').focus();
});

/* ---------- Mudanças em campos ---------- */
const MUDAR = {
  var: el => { escolha.vid = el.value; escolha.qtd = 1; desenhar(); }, metodo: el => { metodo = el.value; desenhar(); },
  opcao: el => { salvarCk({ ...lerCk(), opcao: el.value }); desenhar(); }, retirada: el => { const k = lerCk(); k.endereco = { ...k.endereco, ...lerForm(el.form, Object.keys(ENDERECO_VAZIO)) }; salvarCk({ ...k, retirada: el.checked }); desenhar(); },
  'camp-tipo': el => ajustarCampanha(el.form),
  logo: async el => { const a = el.files[0]; if (!a || semAcesso('loja')) return; try { const x = await reduzir(a, 300, 'image/png'); logoNovo = x; $('#previa-logo').src = x; avisar('Toque em Salvar para usar este logotipo.'); } catch { avisar('Não deu para abrir esta imagem. Tente outra.'); } },
  foto: async el => { const a = el.files[0]; if (!a) return; try { fotoNova = await reduzir(a); $('#previa').innerHTML = `<img class="foto" src="${fotoNova}" alt="Foto escolhida">`; } catch { avisar('Não deu para abrir esta imagem. Tente outra.'); } },
};
/** Diminui a foto para caber no armazenamento do navegador. */
async function reduzir(arquivo, lado = 600, tipo = 'image/jpeg') {
  const b = await createImageBitmap(arquivo), m = Math.min(1, lado / Math.max(b.width, b.height)), c = document.createElement('canvas');
  c.width = Math.round(b.width * m); c.height = Math.round(b.height * m);
  const x = c.getContext('2d'); if (tipo === 'image/jpeg') { x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); } x.drawImage(b, 0, 0, c.width, c.height);
  return c.toDataURL(tipo, .8);
}
const lerForm = (f, chaves) => { const d = new FormData(f); return Object.fromEntries(chaves.filter(k => d.has(k)).map(k => [k, d.get(k)])); };
function filtrar(f) {
  const d = Object.fromEntries([...new FormData(f)].filter(([k, v]) => v && v !== 'destaques')), qs = new URLSearchParams(d).toString();
  history.replaceState(null, '', '#/produtos' + (qs ? '?' + qs : '')); atras = location.hash;
  $('#resultados').innerHTML = resultados(d);
  $('#conteudo h1').textContent = tituloCatalogo(d); $('#contagem').textContent = $('#n-filtro').textContent = contagem(d); $('#chips').innerHTML = chipsCat(d);
}
document.addEventListener('change', ev => { const el = ev.target; if (el.dataset.lista) listar(el); else if (el.dataset.m) MUDAR[el.dataset.m](el); else if (['forma', 'cor'].includes(el.name) && $('#previa') && !$('#previa img')) previaDesenho(); });
document.addEventListener('input', ev => {
  const el = ev.target, m = el.dataset.mascara;
  if (m) el.value = mascaras[m](el.value);
  if (el.getAttribute('aria-invalid')) { el.removeAttribute('aria-invalid'); const e = $(`#${el.id}-erro`); if (e) e.textContent = ''; }
  if (el.dataset.lista === 'busca') listar(el);
  const f = el.form?.dataset.f; if (f === 'filtros') filtrar(el.form); if (f === 'procurar') sugerir(el.value);
});

/** Busca e filtros do painel: mudam só a lista, sem perder o que está sendo digitado. */
function listar(el) {
  if (semAcesso('produto')) return;
  const r = rota(), q = { ...r.q, [el.dataset.lista]: el.value }, qs = new URLSearchParams(Object.entries(q).filter(([, v]) => v)).toString();
  history.replaceState(null, '', '#/' + r.cam + (qs ? '?' + qs : '')); atras = location.hash;
  $('#lista').innerHTML = LISTAS[r.partes[1]](q);
}

/** Sugestões enquanto a pessoa digita na busca. */
function sugerir(t) {
  const l = t.trim().length > 1 ? buscar({ busca: t }).slice(0, 6) : [];
  $('#sugestoes').innerHTML = l.map(p => `<a href="#/produto/${p.id}">${figura(p)}<span>${esc(p.nome)}</span><strong>${reais(menorPreco(p))}</strong></a>`).join('');
}

/* ---------- Formulários ---------- */
/** Mostra os erros nos campos e devolve true se estiver tudo certo. */
function conferir(form, erros) {
  form.querySelectorAll('.campo [name]').forEach(el => { const t = erros[el.name]; $(`#${el.id}-erro`).textContent = t || ''; t ? el.setAttribute('aria-invalid', 'true') : el.removeAttribute('aria-invalid'); });
  $('[aria-invalid]', form)?.focus();
  return valido(erros);
}
const FORMS = {
  filtros: (d, f) => filtrar(f),
  procurar: d => { document.activeElement?.blur(); ir('produtos' + (d.busca.trim() ? '?busca=' + encodeURIComponent(d.busca.trim()) : '')); },
  cep: (d, f) => { const el = $('input', f), ok = digitos(d.cep).length === 8; $(`#${el.id}-erro`).textContent = ok ? '' : 'O CEP tem 8 números.'; if (!ok) { el.setAttribute('aria-invalid', 'true'); return el.focus(); } localStorage.setItem('cheguei4:cep', d.cep); f.closest('dialog')?.close(); desenhar(); avisar('Frete calculado para ' + d.cep + '.'); },
  'ck-contato': (d, f) => { if (conferir(f, validarContato(d))) { salvarCk({ ...lerCk(), contato: d }); ir('checkout/endereco'); } },
  'ck-endereco': (d, f) => {
    const k = lerCk();
    if (d.retirada) { salvarCk({ ...k, retirada: true, opcao: 'retirada' }); return ir('checkout/entrega'); }
    if (!conferir(f, validarEndereco(d))) return;
    const a = lerForm(f, Object.keys(ENDERECO_VAZIO)); salvarCk({ ...k, retirada: false, endereco: a });
    if (d.guardar) mudar(() => { usuarioAtual().enderecos.push({ id: novoId('e'), ...a }); });
    ir('checkout/entrega');
  },
  'ck-entrega': d => { if (d.opcao) ir('checkout/revisao'); else $('#erro-form').textContent = 'Escolha como quer receber.'; },
  achar: (d, f) => { const o = acharPedido(d.codigo); if (conferir(f, o ? {} : { codigo: 'Não achamos esse código. Ele é parecido com CHG-1002.' })) ir('pedido/' + o.codigo); },
  entrar: async (d, f) => {
    if (!conferir(f, limpar({ email: !d.email.trim() && 'Digite seu e-mail.', senha: !d.senha && 'Digite sua senha.' }))) return;
    const e = await entrar(d.email, d.senha, f.dataset.perfil);
    if (e) return void ($('#erro-form').textContent = e);
    if (f.dataset.perfil === 'ADMIN') return navegar();
    localStorage.removeItem('cheguei4:checkout'); depoisDeEntrar();
  },
  criar: async (d, f) => {
    if (!conferir(f, { ...validarContato(d), ...limpar({ senha: d.senha.length < 6 && 'Use pelo menos 6 letras ou números.' }) })) return;
    const e = await criarConta(d); if (e) $('#erro-form').textContent = e; else { localStorage.removeItem('cheguei4:checkout'); depoisDeEntrar(); }
  },
  endereco: (d, f) => { if (!conferir(f, validarEndereco(d))) return; mudar(() => { const u = usuarioAtual(), i = u.enderecos.findIndex(a => a.id === f.dataset.id); if (i < 0) u.enderecos.push({ id: novoId('e'), ...d }); else u.enderecos[i] = { id: f.dataset.id, ...d }; }); ir('conta/enderecos'); avisar('Endereço salvo.'); },
  dados: (d, f) => { const u = usuarioAtual(); if (!conferir(f, validarContato({ ...d, email: u.email }))) return; mudar(() => { Object.assign(usuarioAtual(), { nome: d.nome.trim(), telefone: d.telefone }); }); avisar('Dados salvos.'); },
  // painel da dona
  rastreio: (d, f) => { if (!conferir(f, limpar({ rastreio: d.rastreio.trim().length < 5 && 'Cole o código de rastreio.' }))) return; salvarRastreio(f.dataset.id, d.rastreio); avisar('Código de rastreio salvo.'); },
  cupom: (d, f) => { const r = d.cupom.trim() ? usarCupom(d.cupom) : { erro: 'Digite o código do cupom.' }; if (r.erro) { $('#cupom-erro').textContent = r.erro; $('#cupom').setAttribute('aria-invalid', 'true'); $('#cupom').focus(); } else avisar('Cupom aplicado.'); },
  kit: (d, f) => { const c = campanha(f.dataset.id); let n = 0; const quer = c.produtos.length, cabeTudo = c.produtos.every(id => { const p = produto(id); return cabe(p, p.vars.find(v => v.id === d[id])) > 0; }); if (!cabeTudo) return avisar('Não há peças suficientes para mais um kit.'); c.produtos.forEach(id => { n += porNaSacola(id, d[id], 1); }); avisar(n === quer ? 'Kit no carrinho.' : 'Parte do kit entrou no carrinho.', PC.matches ? null : ['carrinho', 'Ver carrinho']); if (PC.matches) abrir('sacola', gavetaSacola()); },
  'excluir-cat': (d, f) => { const r = excluirCategoria(f.dataset.id, d.destino); if (r.erro) return avisar(r.erro); $('#painel').close(); avisar(r.movidos ? `Categoria excluída. ${plural(r.movidos, 'produto mudou', 'produtos mudaram')} de lugar.` : 'Categoria excluída.'); },
  condicoes: (d, f) => {
    const v = k => lerPreco(d[k]) === null && 'Exemplo: 14,90.', erros = limpar({ pix: errosVenda(d).pix, parcelas: errosVenda(d).parcelas, freteGratis: v('freteGratis'), parcelaMinima: !(lerPreco(d.parcelaMinima) > 0) && 'Exemplo: 10,00.', freteEconomico: v('freteEconomico'), freteExpresso: v('freteExpresso') });
    if (!conferir(f, erros)) return;
    mudar(e => { Object.assign(e.loja, { pix: +d.pix, parcelas: +d.parcelas }, Object.fromEntries(['freteGratis', 'parcelaMinima', 'freteEconomico', 'freteExpresso'].map(k => [k, lerPreco(d[k])]))); }); avisar('Preços e entrega atualizados na loja.');
  },
  'cupom-novo': (d, f) => {
    const codigo = d.codigo.trim().toUpperCase(), pct = /^\d+$/.test(d.pctCupom) ? +d.pctCupom : 0;
    if (!conferir(f, limpar({ codigo: !/^[A-Z0-9]{3,20}$/.test(codigo) ? 'Use de 3 a 20 letras e números.' : E.cupons.some(c => c.codigo === codigo) && 'Já existe um cupom com esse código.', pctCupom: !(pct >= 1 && pct <= 90) && 'Use de 1 a 90.' }))) return;
    mudar(e => { e.cupons.push({ codigo, pct, ativo: true }); }); avisar('Cupom criado.');
  },
  campanha: (d, f) => {
    const todos = new FormData(f), tipo = d.tipo, pct = +d.pct, min = +d.min, preco = lerPreco(d.preco) || 0, inicio = new Date(d.inicio).getTime(), fim = d.fim ? new Date(d.fim).getTime() : null;
    const alvo = tipo === 'preco' || tipo === 'kit' ? 'produtos' : d.alvo, cats = alvo === 'cats' ? todos.getAll('cats') : [], produtos = alvo === 'produtos' ? todos.getAll('produtos') : [], ps = produtos.map(produto);
    const usaPct = tipo === 'desconto' || tipo === 'leve', menorCheio = Math.min(...ps.flatMap(p => p.vars.map(v => v.preco)));
    const erros = limpar({
      nome: d.nome.trim().length < 3 && 'Dê um nome à campanha.', pct: usaPct && !(Number.isInteger(pct) && pct >= 1 && pct <= 90) && 'Use um número de 1 a 90.', min: tipo === 'leve' && !(Number.isInteger(min) && min >= 2 && min <= 20) && 'Use um número de 2 a 20.',
      preco: !usaPct && (!preco ? 'Escreva um preço. Exemplo: 29,90.' : tipo === 'preco' && ps.length && preco >= menorCheio ? `Precisa ser menor que ${reais(menorCheio)}, o preço normal mais baixo da lista.` : tipo === 'kit' && ps.length > 1 && preco >= soma(ps, menorPreco) && `Separados, eles custam ${reais(soma(ps, menorPreco))}. O kit precisa sair por menos.`),
      inicio: !inicio && 'Escolha quando começa.', fim: fim && (fim <= inicio ? 'O fim precisa ser depois do começo.' : fim <= Date.now() && 'Essa data já passou.'),
    });
    if (!conferir(f, erros)) return;
    const falta = alvo === 'cats' && !cats.length ? 'Escolha pelo menos uma categoria.' : alvo === 'produtos' && !produtos.length ? 'Escolha pelo menos um produto.' : tipo === 'kit' && (produtos.length < 2 || produtos.length > 5) ? 'Um kit precisa ter de 2 a 5 produtos.' : '';
    $('#erro-form').textContent = falta; if (falta) return $('#erro-form').scrollIntoView({ block: 'center' });
    const r = salvarCampanha(f.dataset.id, { nome: d.nome.trim(), tipo, alvo, cats, produtos, pct: usaPct ? pct : 0, preco: usaPct ? 0 : preco, min: tipo === 'leve' ? min : 0, inicio, fim, ativa: !!d.ativa });
    if (!r?.erro) { $('#painel').close(); avisar('Campanha salva.'); }
  },
  enviar: (d, f) => { if (!conferir(f, limpar({ rastreio: d.rastreio.trim().length < 5 && 'Cole o código de rastreio.' }))) return; const id = f.dataset.id; salvarRastreio(id, d.rastreio); const r = avancar(id); avisar(r.erro || 'Pedido marcado como enviado.'); },
  estoque: (d, f) => { const [pid, vid] = d.item.split('.'), r = moverEstoque({ pid, vid, tipo: d.tipo, qtd: Number(d.qtd), nota: d.nota.trim() }); if (r.erro) { $('#erro-form').textContent = r.erro; } else { $('#painel').close(); avisar('Estoque atualizado.'); } },
  produto: (d, f) => {
    const erros = limpar({ nome: d.nome.trim().length < 3 && 'Escreva o nome do produto.', desc: !d.desc.trim() && 'Escreva uma descrição curta.', rotulo: !d.rotulo.trim() && 'Exemplo: Tamanho.', off: !(Number.isInteger(+d.off) && +d.off >= 0 && +d.off <= 90) && 'Use um número de 0 a 90.' });
    if (!conferir(f, erros)) return;
    const dizer = t => { $('#erro-form').textContent = t; $('#erro-form').scrollIntoView({ block: 'center' }); }, velho = f.dataset.id && produto(f.dataset.id);
    const linhas = [...f.querySelectorAll('.var-linha')].map(l => { const g = n => $(`[name="${n}"]`, l); return { id: l.dataset.vid, nome: g('v-nome').value.trim(), preco: lerPreco(g('v-preco').value), qtd: Number(g('v-qtd')?.value || 0), tom: g('v-tem').checked ? g('v-tom').value : '' }; });
    if (!linhas.length) return dizer('Coloque pelo menos uma opção com preço.');
    if (linhas.some(l => !l.nome || !l.preco)) return dizer('Preencha o nome e o preço de cada opção. Exemplo de preço: 29,90.');
    if (linhas.some(l => !Number.isInteger(l.qtd) || l.qtd < 0)) return dizer('O estoque precisa ser um número inteiro.');
    if (velho && velho.vars.some(v => v.reservado && !linhas.some(l => l.id === v.id))) return dizer('Uma das opções removidas tem pedido esperando pagamento. Mantenha a opção por enquanto.');
    const r = mudar(e => {
      let p = velho && produto(velho.id);
      if (!p) { p = { id: 'p' + (Math.max(0, ...e.produtos.map(x => +digitos(x.id))) + 1), vars: [], apoio: PRETO, foto: '' }; e.produtos.unshift(p); }
      const vars = linhas.map(l => { const v = p.vars.find(x => x.id === l.id); return v ? { ...v, nome: l.nome, preco: l.preco, tom: l.tom } : { id: novoId('v'), nome: l.nome, preco: l.preco, tom: l.tom, fisico: l.qtd, reservado: 0, nova: l.qtd }; });
      Object.assign(p, { nome: d.nome.trim(), cat: d.cat, desc: d.desc.trim(), detalhes: d.detalhes.split('\n').map(x => x.trim()).filter(Boolean), rotulo: d.rotulo.trim(), forma: d.forma, cor: d.cor, vars, off: +d.off, exemplo: false, ativo: !!d.ativo, destaque: !!d.destaque, novo: !!d.novo });
      if (fotoNova !== null) p.foto = fotoNova;
      vars.forEach(v => { if (v.nova) registrar(e, p.id, v.id, 'entrada', v.nova, 'Estoque inicial'); delete v.nova; });
    });
    if (!r?.erro) { $('#painel').close(); avisar('Produto salvo. A loja já mudou.'); }
  },
  categoria: (d, f) => {
    if (!conferir(f, limpar({ nome: d.nome.trim().length < 2 ? 'Escreva o nome da categoria.' : E.categorias.some(c => c.id !== f.dataset.id && semAcento(c.nome) === semAcento(d.nome)) && 'Já existe uma categoria com esse nome.' }))) return;
    const r = mudar(e => { const x = { nome: d.nome.trim(), frase: d.frase.trim(), forma: d.forma, ativa: !!d.ativa, ...(fotoNova === null ? {} : { foto: fotoNova }) }, c = categoria(f.dataset.id); if (c) Object.assign(c, x); else e.categorias.push({ id: novoId('c'), foto: '', ...x }); });
    if (!r?.erro) { $('#painel').close(); avisar('Categoria salva.'); }
  },
  loja: (d, f) => { if (!conferir(f, limpar({ nome: d.nome.trim().length < 2 && 'Escreva o nome da loja.', rua: !d.rua.trim() && 'Informe o endereço.', cidade: !d.cidade.trim() && 'Informe a cidade.', telefone: digitos(d.telefone).length < 10 && 'Informe com DDD.', ...errosVenda(d) }))) return; mudar(e => { Object.assign(e.loja, d, { nome: d.nome.trim(), logo: logoNovo || e.loja.logo, freteGratis: lerPreco(d.freteGratis), pix: +d.pix, parcelas: +d.parcelas }); }); avisar('Dados da loja salvos.'); },
};
let logoNovo = ''; // logotipo escolhido, ainda sem salvar
const errosVenda = d => ({ freteGratis: lerPreco(d.freteGratis) === null && 'Exemplo: 149,00.', pix: !(d.pix !== '' && Number.isInteger(+d.pix) && +d.pix >= 0 && +d.pix <= 50) && 'Use de 0 a 50.', parcelas: !(Number.isInteger(+d.parcelas) && +d.parcelas >= 1 && +d.parcelas <= 12) && 'Use de 1 a 12.' });
function depoisDeEntrar() { const v = rota().q.volta; if (rota().partes[0] === 'conta') navegar(); else ir(v && /^[a-z/]+$/.test(v) ? v : PC.matches ? 'conta' : 'perfil', true); }
document.addEventListener('submit', async ev => { const f = ev.target; if (!f.dataset.f) return; ev.preventDefault(); if (semAcesso(f.dataset.f)) return; await FORMS[f.dataset.f](Object.fromEntries(new FormData(f)), f); });

/* ---------- Início ---------- */
history.scrollRestoration = 'manual';
addEventListener('hashchange', navegar);
addEventListener('scroll', () => { if (!$('#folha').open && (location.hash || '#/') === atras) rolou[atras] = scrollY; }, { passive: true });
PC.addEventListener('change', () => { if (E) desenhar(); });
$('#folha').addEventListener('cancel', ev => { ev.preventDefault(); fecharFolha(); });
document.addEventListener('keydown', ev => { const d = ev.key === 'Escape' && !PC.matches && $('.filtros details[open]'); if (d) { d.open = false; $('summary', d).focus(); } });
/** De segundo em segundo: atualiza os cronômetros e, quando uma campanha começa ou acaba, muda os preços na hora. */
let campanhasDeAgora = '';
setInterval(() => {
  if (!E) return;
  document.querySelectorAll('[data-fim]').forEach(x => { x.textContent = faltaPara(+x.dataset.fim); });
  const agora = valendo().map(c => c.id).join(), mudou = agora !== campanhasDeAgora;
  if (mudou && !digitando()) { campanhasDeAgora = agora; desenhar(); }
}, 1000);
const digitando = () => !!document.activeElement?.closest('form[data-f], [data-lista]');
addEventListener('storage', ev => { // outra aba mudou algo
  if (ev.key && !ev.key.startsWith('cheguei4:')) return;
  E = lerEstado() || E;
  if (!digitando()) desenhar(); // não apaga o que a pessoa está digitando
});
carregar().then(() => { campanhasDeAgora = valendo().map(c => c.id).join(); navegar(); });
