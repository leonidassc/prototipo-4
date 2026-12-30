// Telas da loja. Cada tela devolve { titulo, html }.
const ICONES = {
  busca: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.5 15.5 21 21', sacola: 'M5 8h14l1.2 13H3.8zM8.5 10V7a3.5 3.5 0 0 1 7 0v3',
  menu: 'M4 7h16M4 12h16M4 17h16', fechar: 'M5 5l14 14M19 5 5 19', mais: 'M12 5v14M5 12h14', menos: 'M5 12h14', ok: 'm4.5 12.5 5 5L20 7',
  local: 'M12 21s-7-6.500-7-11.500a7 7 0 0 1 14 0C19 14.500 12 21 12 21zM12 7.500a2 2 0 1 0 0 4 2 2 0 0 0 0-4z', caixa: 'M3 7.500 12 3l9 4.500v9L12 21l-9-4.500zM3 7.500l9 4.500 9-4.500M12 12v9', volta: 'M4 9h11a5 5 0 0 1 0 10H8M4 9l4-4M4 9l4 4', pix: 'M12 3l9 9-9 9-9-9zM8 12h8', cartao: 'M3 6h18v12H3zM3 10h18', loja: 'M4 10v10h16V10M2.500 10 5 4h14l2.500 6zM10 20v-6h4v6', esq: 'M15 5l-7 7 7 7', dir: 'M9 5l7 7-7 7',
  coracao: 'M12 20S3.5 14.5 3.5 8.8C3.5 4 10 3 12 7.500c2-4.500 8.500-3.500 8.500 1.300C20.500 14.500 12 20 12 20z', pessoa: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4.500 21c0-8 15-8 15 0',
  casa: 'M3.500 11.500 12 4l8.500 7.500M6 10v10h12V10M10 20v-5h4v5', recibo: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9.500 8h5M9.500 12h5', etiqueta: 'M4 4h8l8.500 8.500-8 8L4 12zM8.500 8.500v.01', porcento: 'M19 5 5 19M7.500 5a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM16.500 14a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z',
  gente: 'M9 5a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7zM2.500 20c0-6.500 13-6.500 13 0M16 5.500a3.500 3.500 0 0 1 0 6M18.500 15c2 .8 3 2.500 3 5', sair: 'M13 4H5v16h8M10 12h11M17.500 8.500 21 12l-3.500 3.500', grade: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z', lapis: 'M4 20l1-4.500L16.500 4 20 7.500 8.500 19z',
  lixo: 'M4.500 7h15M9 7V4h6v3M6.500 7l1 13.500h9l1-13.500', filtro: 'M4 7h16M7 12h10M10 17h4', relogio: 'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zM12 7.500V12l3 2', estoque: 'M4 20V9l8-5 8 5v11M8 20v-7h8v7M8 16.500h8', escudo: 'M12 3 5 6v5.500c0 4.500 3 7.500 7 9.500 4-2 7-5 7-9.500V6z', chat: 'M4 5h16v11H11l-4.500 4v-4H4z', presente: 'M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7C9 7 7 6 7.500 4.500S11 4 12 7c1-3 4-4 4.500-2.500S15 7 12 7z', foto: 'M3 7h5l1.500-3h5L16 7h5v13H3zM12 10a3.500 3.500 0 1 0 0 7 3.500 3.500 0 0 0 0-7z',
};
const logo = () => esc(E.loja.logo || 'img/logo.png');
const icone = (n, t = 26, cheio) => `<svg class="ico" width="${t}" height="${t}" viewBox="0 0 24 24" fill="${cheio ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICONES[n]}"/></svg>`;
const bolinhas = t => `<span class="bolinhas" role="img" aria-label="${esc(t)}">${[...t].map((l, i) => { const d = i - (t.length - 1) / 2; return `<span aria-hidden="true" style="transform:translateY(${d * d * .14}em) rotate(${d * 8}deg)">${esc(l)}</span>`; }).join('')}</span>`;
const fundo = p => p.foto || ['#8FD6F5', '#5BC4F0', '#BFE7F9'].includes(p.cor.toUpperCase()) || digitos(p.id).slice(-1) % 2 ? 'claro' : 'azul';

/** Campo de formulário com rótulo e lugar para o erro. */
function campo(nome, rotulo, valor = '', { tipo = 'text', opcoes, area, inteiro = true, attr = '', dica = '' } = {}) {
  const id = 'c-' + nome, base = `id="${id}" name="${nome}" aria-describedby="${id}-erro" ${attr}`;
  const c = opcoes ? `<select ${base}>${opcoes.map(([v, t]) => `<option value="${esc(v)}" ${String(v) === String(valor) ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>`
    : area ? `<textarea ${base} rows="3">${esc(valor)}</textarea>` : `<input type="${tipo}" ${base} value="${esc(valor)}">`;
  return `<div class="campo ${inteiro ? 'inteiro' : ''}"><label for="${id}">${rotulo}</label>${dica ? `<small>${dica}</small>` : ''}${c}<p class="erro" id="${id}-erro"></p></div>`;
}
const camposEndereco = a => campo('cep', 'CEP', a.cep, { inteiro: false, attr: 'inputmode="numeric" autocomplete="postal-code" data-mascara="cep"' })
  + campo('uf', 'Estado', a.uf, { inteiro: false, opcoes: [['', 'Escolha'], ...UFS.map(u => [u, u])] })
  + campo('cidade', 'Cidade', a.cidade, { attr: 'autocomplete="address-level2"' }) + campo('rua', 'Rua ou avenida', a.rua, { attr: 'autocomplete="address-line1"' })
  + campo('numero', 'Número', a.numero, { inteiro: false }) + campo('complemento', 'Complemento', a.complemento, { inteiro: false, attr: 'placeholder="Opcional"' })
  + campo('bairro', 'Bairro', a.bairro);
const ENDERECO_VAZIO = { cep: '', uf: '', cidade: '', rua: '', numero: '', complemento: '', bairro: '' };
const textoEndereco = a => `${esc(a.rua)}, ${esc(a.numero)}${a.complemento ? ', ' + esc(a.complemento) : ''}<br>${esc(a.bairro)}, ${esc(a.cidade)}, ${esc(a.uf)}<br>CEP ${esc(a.cep)}`;

const precoHTML = (p, c, cheio) => { const off = Math.round((1 - c / cheio) * 100); return `${c < cheio ? `<s><span class="so-leitor">De </span>${reais(cheio)}</s>` : ''}<strong><span class="so-leitor">Por </span>${reais(c)}</strong>${off > 0 ? `<b class="off">${off}% OFF</b>` : ''}`; };
function cartao(p, h = 'h3') {
  const tot = livreTotal(p), tons = p.vars.filter(v => v.tom), fav = ehFavorito(p.id), vm = varMenor(p), m = valor(p, vm);
  const selo = !tot ? 'Esgotado' : tot <= POUCO ? (tot === 1 ? 'Última peça' : 'Últimas ' + tot) : p.novo ? 'Novo' : '';
  return `<article class="cartao ${tot ? '' : 'esgotado'}">
    <div class="quadro ${fundo(p)}"><div class="arte">${figura(p)}</div>${selo ? `<span class="selo">${selo}</span>` : ''}</div>
    <${h}><a href="#/produto/${p.id}">${esc(p.nome)}</a></${h}>
    <p class="preco">${precoHTML(p, m, vm.preco)}</p>
    ${variosPrecos(p) ? `<p class="mini">${p.vars.length} opções de ${esc(p.rotulo.toLowerCase())}</p>` : parcelado(m) ? `<p class="mini">${parcelado(m)}</p>` : ''}
    ${E.loja.pix ? `<p class="mini pix">${reais(noPix(m))} no Pix</p>` : ''}
    ${tons.length > 1 ? `<p class="tons" aria-label="${tons.length} opções">${tons.slice(0, 5).map(v => `<i style="background:${esc(v.tom)}"></i>`).join('')}</p>` : ''}
    <button class="redondo fav" data-a="fav" data-id="${p.id}" aria-pressed="${fav}" aria-label="Favoritar ${esc(p.nome)}">${icone('coracao', 19, fav)}</button>
    ${tot ? `<button class="redondo por" data-a="rapido" data-id="${p.id}" aria-label="Colocar ${esc(p.nome)} no carrinho">${icone('mais', 20)}</button>` : ''}
  </article>`;
}
const grade = (l, h) => `<div class="grade">${l.map(p => cartao(p, h)).join('')}</div>`;
const quantidade = (acao, q, max, dados, nome) => `<div class="qtd" role="group" aria-label="Quantidade de ${esc(nome)}"><button type="button" data-a="${acao}" ${dados} data-v="${q - 1}" aria-label="Diminuir" ${q <= 1 ? 'disabled' : ''}>${icone('menos', 20)}</button><output aria-live="polite">${q}</output><button type="button" data-a="${acao}" ${dados} data-v="${q + 1}" aria-label="Aumentar" ${q >= max ? 'disabled' : ''}>${icone('mais', 20)}</button></div>`;
const listaItens = (itens, fotos) => `<ul class="itens">${itens.map(i => `<li>${fotos ? `<i class="mini-fig">${figura(produto(i.pid) || { ...i, foto: '' })}</i>` : ''}<span>${i.qtd} x ${esc(i.nome)}<small>${esc(i.varNome)}</small></span><strong>${reais(i.preco * i.qtd)}</strong></li>`).join('')}</ul>`;
/** s = { sub, promos, cupom, descCupom, base }: serve para o carrinho e para o pedido. */
const totais = (s, frete, desconto) => `<dl class="totais"><div><dt>Subtotal</dt><dd>${reais(s.sub)}</dd></div>${s.promos.map(x => `<div class="desc"><dt>${esc(x.nome)}</dt><dd>-${reais(x.valor)}</dd></div>`).join('')}${s.descCupom ? `<div class="desc"><dt>Cupom ${esc(s.cupom)}</dt><dd>-${reais(s.descCupom)}</dd></div>` : ''}<div><dt>Frete</dt><dd>${frete == null ? 'a calcular' : frete ? reais(frete) : 'Grátis'}</dd></div>${desconto ? `<div class="desc"><dt>Desconto no Pix</dt><dd>-${reais(desconto)}</dd></div>` : ''}<div class="total"><dt>Total</dt><dd>${reais(s.base + (frete || 0) - (desconto || 0))}</dd></div></dl>`;
const vazio = (t, x, link, rotulo) => `<div class="vazio"><h2>${t}</h2><p>${x}</p>${link ? `<a class="btn" href="${link}">${rotulo}</a>` : ''}</div>`;

/* ---------- Campanhas ---------- */
/** O cronômetro só existe quando a campanha tem data de fim. */
const cronometro = c => c.fim ? `<p class="prazo">${icone('relogio', 20)}<span>Termina em</span> <b data-fim="${c.fim}">${faltaPara(c.fim)}</b></p>` : '';
function faltaPara(fim) {
  const s = Math.max(0, Math.floor((fim - Date.now()) / 1000)), d = Math.floor(s / 86400), n = x => String(Math.floor(x)).padStart(2, '0');
  return d ? `${d} ${d === 1 ? 'dia' : 'dias'} e ${n(s % 86400 / 3600)}h` : `${n(s / 3600)}:${n(s % 3600 / 60)}:${n(s % 60)}`;
}
const dataCurta = t => new Date(t).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }).replace(',', ' às');
const chamada = c => ({ desconto: `${c.pct}% OFF`, preco: `Por ${reais(c.preco)}`, leve: `Leve ${c.min}, ganhe ${c.pct}%`, kit: `Kit por ${reais(c.preco)}` })[c.tipo];
const regraCamp = c => ({ desconto: 'O desconto já aparece no preço dos produtos.', preco: 'O preço da campanha já aparece nos produtos.', leve: `Junte ${c.min} ou mais peças desta lista no carrinho. O desconto entra sozinho.`, kit: 'O preço do kit entra sozinho quando todos os produtos estão no carrinho.' })[c.tipo];
function cartaoCamp(c) {
  const l = c.tipo === 'kit' ? c.produtos.map(produto) : produtosDaCampanha(c).filter(livreTotal);
  return `<li class="camp camp-${c.tipo}"><a href="#/campanha/${esc(c.id)}"><div><h3>${esc(c.nome)}</h3><strong>${chamada(c)}</strong>${c.tipo === 'kit' ? `<p>Separados, ${reais(somaKit(c))}</p>` : ''}${cronometro(c)}<span class="camp-ver">${c.tipo === 'kit' ? 'Montar o kit' : 'Ver produtos'}</span></div><span class="camp-figs" aria-hidden="true">${l.slice(0, 3).map(p => `<i>${figura(p)}</i>`).join('')}</span></a></li>`;
}
const faixaCampanhas = () => { const l = campanhasNaLoja(); return l.length ? `<section class="larg faixa"><h2 class="titulo">Promoções</h2><ul class="camps">${l.map(cartaoCamp).join('')}</ul></section>` : ''; };
function telaCampanha(id) {
  const c = campanha(id);
  if (!c || !campanhasNaLoja().includes(c)) return { titulo: 'Promoção encerrada', curto: true, volta: true, html: `<div class="larg pagina">${vazio('Esta promoção não está valendo', 'Ela pode ter terminado. Veja o que está em oferta agora.', '#/produtos?oferta=1', 'Ver ofertas')}</div>` };
  const topo = `<div class="camp-topo camp-${c.tipo}"><h1 class="titulo">${esc(c.nome)}</h1><strong>${chamada(c)}</strong><p>${regraCamp(c)}${c.fim ? ` Vale até ${dataCurta(c.fim)}.` : ''}</p>${cronometro(c)}</div>`;
  if (c.tipo !== 'kit') return { titulo: c.nome, curto: true, volta: true, html: `<div class="larg pagina">${topo}${grade(produtosDaCampanha(c).sort((a, b) => !livreTotal(a) - !livreTotal(b)), 'h2')}</div>` };
  return { titulo: c.nome, curto: true, volta: true, html: `<div class="larg pagina">${topo}<form class="kit" data-f="kit" data-id="${esc(c.id)}"><ul>${c.produtos.map(produto).map(p => { const op = p.vars.filter(livre); return `<li><a href="#/produto/${p.id}"><span class="quadro ${fundo(p)}"><span class="arte">${figura(p)}</span></span><strong>${esc(p.nome)}</strong></a><span>${reais(menorPreco(p))} separado</span>${op.length > 1 ? `<label>${esc(p.rotulo)}<select name="${p.id}">${op.map(v => `<option value="${v.id}">${esc(v.nome)}</option>`).join('')}</select></label>` : `<input type="hidden" name="${p.id}" value="${op[0].id}">`}</li>`; }).join('')}</ul><div class="painel pilha"><p>Separados <s>${reais(somaKit(c))}</s></p><p class="kit-preco">${reais(c.preco)}</p><p>Você economiza ${reais(somaKit(c) - c.preco)}</p><button class="btn">Colocar o kit no carrinho</button></div></form></div>` };
}
/** Avisos de campanha na página do produto. */
function avisosCamp(p, v) {
  const c = campanhaDoPreco(p, v), outras = campanhasNaLoja().filter(x => ['leve', 'kit'].includes(x.tipo) && noAlvo(x, p));
  return `${c ? `<div class="aviso-camp"><a href="#/campanha/${esc(c.id)}">${esc(c.nome)}</a>${cronometro(c)}</div>` : ''}${outras.map(x => `<a class="aviso-camp" href="#/campanha/${esc(x.id)}">${icone(x.tipo === 'kit' ? 'presente' : 'porcento', 20)}<span><strong>${esc(x.nome)}</strong>${chamada(x)}</span></a>`).join('')}`;
}

/* ---------- Home ---------- */
const trilho = (id, titulo, lista, link = '') => lista.length ? `<section class="larg faixa" aria-labelledby="t-${id}"><div class="linha"><h2 class="titulo" id="t-${id}">${titulo}</h2>${link ? `<a class="link" href="${link}">Ver tudo</a>` : ''}<span class="setas"><button class="redondo" data-a="rolar" data-id="${id}" data-v="-1" aria-label="Voltar em ${titulo}">${icone('esq', 20)}</button><button class="redondo" data-a="rolar" data-id="${id}" data-v="1" aria-label="Avançar em ${titulo}">${icone('dir', 20)}</button></span></div><div class="trilho" id="r-${id}">${lista.map(p => cartao(p)).join('')}</div></section>` : '';
const recentes = fora => vistos().filter(id => id !== fora).map(produto).filter(naLoja);
function vantagens() {
  const l = E.loja;
  return `<ul class="vantagens">${[l.freteGratis && ['caixa', 'Frete grátis', `nas compras acima de ${reais(l.freteGratis)}`], l.pix && ['pix', `${l.pix}% off no Pix`, 'desconto nos produtos'], l.parcelas > 1 && ['cartao', `Até ${l.parcelas}x sem juros`, 'no cartão'], ['loja', 'Retire na loja', `de graça, em ${esc(l.cidade)}`]].filter(Boolean).map(([i, t, x]) => `<li>${icone(i, 26)}<span><strong>${t}</strong>${x}</span></li>`).join('')}</ul>`;
}
const atalho = ([nome, foto, qs]) => `<li><a href="#/produtos?${qs}"><span class="com-foto"><img class="foto" src="${foto}" alt=""></span>${nome}</a></li>`;
function telaHome() {
  const com = vitrine().filter(livreTotal), of = com.filter(emOferta).sort((a, b) => offDe(b) - offDe(a)), dest = com.filter(p => p.destaque), dez = com.filter(p => menorPreco(p) === 1000);
  const cores = [['rosa', AZUL], ['azul', ROSA], ['preto', AZUL], ['claro', ROSA]];
  return { titulo: 'Maquiagem e cosméticos', html: `
  <section class="fachada" aria-label="Fachada da loja"><div class="parede"><div class="larg frente">
    <div class="letreiro"><img class="placa" src="${logo()}" alt="Logo da ${esc(E.loja.nome)}" width="400" height="400"><div><h1>${esc(E.loja.nome)}</h1><p>Beleza de ${esc(E.loja.cidade)}, na sua casa.</p></div>${dez.length ? '<a class="btn branco" href="#/produtos?preco=10">Produtos selecionados por R$ 10</a>' : ''}</div>
    <ul class="vidro" aria-label="Produtos na vitrine">${dest.slice(0, 4).map(p => `<li><a href="#/produto/${p.id}" aria-label="${esc(p.nome)}, ${reais(menorPreco(p))}">${figura(p)}<span>${reais(menorPreco(p))}</span></a></li>`).join('')}</ul>
    <a class="porta" href="#/produtos"><span class="prateleiras" aria-hidden="true">${[0, 1, 2, 3, 1, 0].map(n => `<i style="background:${[ROSA, AZUL, '#FFE3F1', '#fff'][n]}"></i>`).join('')}</span><strong>Entrar na loja</strong></a>
  </div></div><div class="calcada"></div></section>
  <div class="larg">${vantagens()}</div>
  <nav class="larg faixa" aria-label="Departamentos"><ul class="cats">${ATALHOS.slice(0, 1).map(atalho).join('')}${E.categorias.filter(c => c.ativa).map((c, i) => { const [f, cor] = cores[i % 4]; return `<li><a href="#/produtos?cat=${esc(c.id)}"><span class="${c.foto ? 'com-foto' : f}">${figura({ foto: c.foto, forma: c.forma, cor, apoio: f === 'preto' ? ROSA : PRETO })}</span>${esc(c.nome)}</a></li>`; }).join('')}${ATALHOS.slice(1).map(atalho).join('')}</ul></nav>
  ${faixaCampanhas()}
  <div class="fundo-azul">${trilho('ofertas', 'Ofertas', [...of, ...dez.filter(p => !emOferta(p))], '#/produtos?oferta=1')}</div>
  ${trilho('vistos', 'Você viu por último', recentes())}
  <section class="larg faixa"><div class="linha"><h2 class="titulo">Destaques</h2><a class="link" href="#/produtos">Ver os ${vitrine().length} produtos</a></div>${grade([...dest, ...com.filter(p => !p.destaque)].slice(0, 12))}</section>
  ${trilho('novos', 'Acabou de chegar', com.filter(p => p.novo), '#/produtos?ordem=novidades')}
  ${trilho('ate30', 'Mimos até R$ 30', com.filter(p => menorPreco(p) <= 3000 && menorPreco(p) !== 1000).sort((a, b) => menorPreco(a) - menorPreco(b)), '#/produtos?preco=1')}
  <section class="sobre"><div class="larg"><img src="img/loja/fachada.jpg" alt="Fachada rosa da loja, com o logo e a vitrine" width="900" height="900"><div><h2 class="titulo">É só procurar a parede rosa</h2>
    <p>A ${esc(E.loja.nome)} fica na ${esc(E.loja.rua)}, em ${esc(E.loja.cidade)}. ${esc(E.loja.sobre)}</p></div><a class="btn escuro" href="#/contato">Como chegar</a></div></section>` };
}

/* ---------- Catálogo ---------- */
function resultados(q) {
  const l = buscar(q);
  return l.length ? grade(l, 'h2') : vazio('Não achamos nada assim', 'Tente outra palavra ou tire algum filtro.', '#/produtos', 'Ver tudo') + trilho('dica', 'Talvez você goste', vitrine().filter(p => p.destaque && livreTotal(p)));
}
const contagem = q => { const n = buscar(q).length; return n === 1 ? '1 produto' : n + ' produtos'; };
const tituloCatalogo = q => q.busca ? `Resultados para "${q.busca}"` : categoria(q.cat)?.nome || (q.preco === '10' ? 'Tudo por R$ 10' : q.oferta ? 'Ofertas' : 'Todos os produtos');
const chipsCat = q => { const url = cat => { const d = new URLSearchParams(Object.entries({ ...q, cat }).filter(([, v]) => v)).toString(); return '#/produtos' + (d ? '?' + d : ''); }; return [['', 'Tudo'], ...E.categorias.filter(c => c.ativa).map(c => [c.id, c.nome])].map(([id, t]) => `<a href="${esc(url(id))}" ${(q.cat || '') === id ? 'aria-current="true"' : ''}>${esc(t)}</a>`).join(''); };
function telaCatalogo(_, q) {
  const radio = (nome, itens, atual) => itens.map(([v, t, n]) => `<label class="op"><input type="radio" name="${nome}" value="${esc(v)}" ${(atual || '') === v ? 'checked' : ''}><span>${esc(t)}</span>${n == null ? '' : `<small>${n}</small>`}</label>`).join('');
  return { titulo: tituloCatalogo(q), aba: 'buscar', html: `<div class="larg pagina catalogo">
    <nav class="chips so-cel" id="chips" aria-label="Categorias">${chipsCat(q)}</nav>
    <form class="filtros" id="filtros" data-f="filtros"><input type="hidden" name="busca" value="${esc(q.busca || '')}"><details ${matchMedia('(min-width:900px)').matches ? 'open' : ''}><summary>${icone('filtro', 20)}Filtrar</summary><div class="filtro-corpo">
      <fieldset><legend>Categoria</legend>${radio('cat', [['', 'Todas'], ...E.categorias.filter(c => c.ativa).map(c => [c.id, c.nome, vitrine().filter(p => p.cat === c.id).length])], q.cat)}</fieldset>
      <fieldset><legend>Preço</legend>${radio('preco', [['', 'Qualquer preço'], ...FAIXAS.map(f => [f[0], f[1]])], q.preco)}</fieldset>
      <fieldset><legend>Mais filtros</legend><label class="op"><input type="checkbox" name="oferta" value="1" ${q.oferta ? 'checked' : ''}><span>Em oferta</span></label><label class="op"><input type="checkbox" name="estoque" value="1" ${q.estoque ? 'checked' : ''}><span>Só disponíveis</span></label></fieldset>
      <div class="filtro-fim"><a class="link" href="#/produtos">Limpar filtros</a><button type="button" class="btn so-cel" data-a="fechar-filtro">Ver <span id="n-filtro">${contagem(q)}</span></button></div></div></details></form>
    <div class="lista"><div class="linha"><div><h1 class="titulo">${esc(tituloCatalogo(q))}</h1><p id="contagem" role="status">${contagem(q)}</p></div><label class="ordenar">Ordenar por <select name="ordem" form="filtros">${ORDENS.map(([v, t]) => `<option value="${v}" ${q.ordem === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label></div><div id="resultados">${resultados(q)}</div></div></div>` };
}

/* ---------- Produto ---------- */
let escolha = { id: '', vid: '', qtd: 1, vista: 0 };
const formCep = () => `<form class="cep" data-f="cep" novalidate><label for="cep-frete">Calcular frete</label><div><input id="cep-frete" name="cep" inputmode="numeric" autocomplete="postal-code" placeholder="00000-000" data-mascara="cep" value="${esc(meuCep())}" aria-describedby="cep-frete-erro"><button class="btn escuro">OK</button></div><p class="erro" id="cep-frete-erro"></p></form>`;
function telaProduto(id) {
  const p = produto(id);
  if (!naLoja(p)) return telaNada();
  if (escolha.id !== id) escolha = { id, vid: (p.vars.find(livre) || p.vars[0]).id, qtd: 1, vista: 0 };
  const v = p.vars.find(x => x.id === escolha.vid) || p.vars[0], max = cabe(p, v), l = livre(v), fav = ehFavorito(id), c = valor(p, v), cat = categoria(p.cat);
  escolha.vid = v.id; escolha.qtd = Math.min(escolha.qtd, Math.max(1, max));
  const vistas = p.foto ? ['frente'] : ['frente', 'dupla', 'perto'];
  const outros = vitrine().filter(x => x.id !== id && livreTotal(x)), rel = [...outros.filter(x => x.cat === p.cat), ...outros.filter(x => x.cat !== p.cat && x.destaque)].slice(0, 10);
  const junto = l ? [p, ...outros.filter(x => x.cat === p.cat).sort((a, b) => menorPreco(a) - menorPreco(b)).slice(0, 2)] : [];
  const primeira = x => x === p ? v : x.vars.find(livre), somaJunto = soma(junto, x => valor(x, primeira(x)));
  const jaVai = verSacola().base + c * escolha.qtd, cep = meuCep();
  const botoes = l && !max ? '<button class="btn" data-a="abrir-sacola">Ver carrinho</button>' : l ? '<button class="btn" data-a="comprar-ja">Comprar agora</button><button class="btn suave" data-a="por">Pôr no carrinho</button>' : '<button class="btn" disabled>Esgotado</button>';
  return { titulo: p.nome, fixo: l ? `${!max ? botoes : '<button class="btn claro" data-a="por">Pôr no carrinho</button><button class="btn" data-a="comprar-ja">Comprar agora</button>'}` : '', html: `<div class="larg pagina"><nav class="migalha" aria-label="Você está em"><a href="#/">Início</a> / <a href="#/produtos?cat=${esc(p.cat)}">${esc(cat.nome)}</a></nav>
  <article class="detalhe">
    <div class="galeria">${vistas.length > 1 ? `<div class="minis">${vistas.map((x, i) => `<button data-a="vista" data-v="${i}" aria-pressed="${i === escolha.vista}" aria-label="Ver imagem ${i + 1} de 3">${figura(p, { tom: v.tom, vista: x })}</button>`).join('')}</div>` : ''}<div class="quadro grande ${fundo(p)}"><div class="arte" id="arte">${figura(p, { tom: v.tom, vista: vistas[escolha.vista] || 'frente', alt: 'Imagem de ' + p.nome })}</div></div></div>
    <div class="info">${p.novo ? '<span class="etiqueta">Novo</span>' : ''}<h1>${esc(p.nome)}</h1>
      <div class="valor">${precoHTML(p, c, v.preco)}</div>${E.loja.pix ? `<p class="pix"><strong>${reais(noPix(c))} no Pix</strong> (${E.loja.pix}% off)</p>` : ''}${parcelado(c) ? `<p>ou ${parcelado(c)}</p>` : ''}${p.exemplo ? '<p class="nota">Preço de exemplo, a confirmar com a loja.</p>' : ''}
      ${avisosCamp(p, v)}
      <fieldset class="opcoes"><legend>${esc(p.rotulo)}: <strong>${esc(v.nome)}</strong></legend>${p.vars.map(x => `<label class="${livre(x) ? '' : 'acabou'}"><input type="radio" name="var" data-m="var" value="${x.id}" ${x.id === v.id ? 'checked' : ''}><span>${x.tom ? `<i style="background:${esc(x.tom)}"></i>` : ''}${esc(x.nome)}${livre(x) ? '' : '<b class="so-leitor"> esgotado</b>'}</span></label>`).join('')}</fieldset>
      <h2>O que você precisa saber</h2><ul class="pontos">${p.detalhes.map(d => `<li>${esc(d)}</li>`).join('')}</ul><p>${esc(p.desc)}</p></div>
    <div class="caixa-compra">
      ${cep ? `<ul class="prazos">${opcoesEntrega(cep, jaVai).map(o => `<li><span><strong>${o.nome}</strong>${o.prazo}</span><b class="${o.preco ? '' : 'gratis'}">${o.preco ? reais(o.preco) : 'Grátis'}</b></li>`).join('')}</ul>` : ''}${formCep()}
      <p class="estoque ${l <= POUCO || !max ? 'pouco' : ''}" role="status">${!l ? 'Esgotado nesta opção.' : !max ? 'Todas as peças disponíveis já estão no seu carrinho.' : l <= POUCO ? (l === 1 ? 'Só resta 1 peça.' : `Só restam ${l} peças.`) : 'Em estoque'}</p>
      ${max ? `<div class="linha"><span>Quantidade</span>${quantidade('qtd', escolha.qtd, max, '', p.nome)}</div>` : ''}${botoes}
      <button class="link com-ico" data-a="fav" data-id="${id}" aria-pressed="${fav}">${icone('coracao', 20, fav)} ${fav ? 'Nos favoritos' : 'Favoritar'}</button>
      <ul class="garantias"><li>${icone('volta', 20)}<a href="#/trocas">Desistiu? Você tem 7 dias para devolver</a></li><li>${icone('loja', 20)}Retire de graça na loja</li></ul></div>
  </article>
  ${junto.length > 1 ? `<section class="junto"><h2 class="titulo">Leve junto</h2><div><ul>${junto.map(x => `<li><a href="#/produto/${x.id}"><span class="quadro ${fundo(x)}"><span class="arte">${figura(x, { tom: primeira(x).tom })}</span></span>${esc(x.nome)}<small>${esc(primeira(x).nome)}</small><strong>${reais(valor(x, primeira(x)))}</strong></a></li>`).join('')}</ul><div class="junto-total"><p>${junto.length} produtos por <strong>${reais(somaJunto)}</strong></p><button class="btn" data-a="junto" data-v="${junto.map(x => x.id + '.' + primeira(x).id).join(',')}">Colocar os ${junto.length} no carrinho</button></div></div></section>` : ''}</div>
  ${trilho('rel', 'Quem viu este pode gostar', rel)}${trilho('vistosp', 'Você viu por último', recentes(id))}` };
}
const telaFavoritos = () => ({ titulo: 'Favoritos', aba: 'favoritos', curto: true, html: `<div class="larg pagina"><h1 class="titulo">Favoritos</h1>${listaFavoritos()}</div>` });
const listaFavoritos = () => favoritos().length ? grade(favoritos(), 'h2') : vazio('Nenhum favorito ainda', 'Toque no coração de um produto para guardar aqui.', '#/produtos', 'Ver produtos');

/* ---------- Sacola ---------- */
const itensSacola = s => `<ul class="sac">${s.itens.map(i => { const d = `data-id="${i.p.id}" data-vid="${i.v.id}"`; return `<li><div class="quadro ${fundo(i.p)}"><div class="arte">${figura(i.p, { tom: i.v.tom })}</div></div><div>
  <a href="#/produto/${i.p.id}">${esc(i.p.nome)}</a><span>${esc(i.p.rotulo)}: ${esc(i.v.nome)}</span>${i.problema ? `<p class="erro">${i.problema} ${i.max ? `<button class="link" data-a="sac-qtd" ${d} data-v="${i.max}">Ajustar</button>` : ''}</p>` : ''}
  <div class="linha">${quantidade('sac-qtd', i.qtd, i.max, d, i.p.nome)}<strong>${reais(i.total)}</strong></div><button class="link" data-a="sac-qtd" ${d} data-v="0" aria-label="Remover ${esc(i.p.nome)}">Remover</button></div></li>`; }).join('')}</ul>`;
/** Quanto falta para o frete grátis. */
function progresso(sub) {
  const alvo = E.loja.freteGratis; if (!alvo) return '';
  const falta = alvo - sub;
  return `<div class="progresso"><p>${falta > 0 ? `Faltam <strong>${reais(falta)}</strong> para o frete grátis` : '<strong>Você ganhou frete grátis</strong> na entrega econômica'}</p><div aria-hidden="true"><i style="width:${Math.min(100, sub / alvo * 100)}%"></i></div></div>`;
}
const complete = () => { const l = sugestoes(); return l.length ? `<section class="complete"><h3>Aproveite e leve</h3><ul>${l.map(p => `<li><a href="#/produto/${p.id}"><span class="quadro ${fundo(p)}"><span class="arte">${figura(p)}</span></span><span>${esc(p.nome)}<strong>${reais(menorPreco(p))}</strong></span></a><button class="btn claro mini" data-a="rapido" data-id="${p.id}" aria-label="Adicionar ${esc(p.nome)}">Adicionar</button></li>`).join('')}</ul></section>` : ''; };
const avisoQuase = s => quaseLa(s.itens).map(({ c, falta }) => `<p class="quase">${icone('porcento', 20)}<span>Falta${falta > 1 ? 'm' : ''} <strong>${falta} ${falta > 1 ? 'peças' : 'peça'}</strong> para ganhar ${c.pct}% em <a href="#/campanha/${esc(c.id)}">${esc(c.nome)}</a></span></p>`).join('');
const formCupom = s => s.cupom ? `<p class="cupom-ok">${icone('etiqueta', 20)}<span>Cupom <strong>${esc(s.cupom)}</strong> aplicado</span><button class="link" data-a="tirar-cupom">Tirar</button></p>` : `<form class="cep" data-f="cupom" novalidate><label for="cupom">Tem cupom?</label><div><input id="cupom" name="cupom" autocomplete="off" autocapitalize="characters" maxlength="20" placeholder="Código" aria-describedby="cupom-erro"><button class="btn escuro">Usar</button></div><p class="erro" id="cupom-erro"></p></form>`;
const sacolaVazia = () => vazio('Seu carrinho está vazio', 'Que tal começar por um blush?', '#/produtos', 'Ver produtos');
function gavetaSacola() {
  const s = verSacola();
  return `<header><h2>Seu carrinho${s.qtd ? ` (${s.qtd})` : ''}</h2><button class="redondo" data-a="fechar" aria-label="Fechar carrinho">${icone('fechar')}</button></header><div class="corpo">${s.itens.length ? progresso(s.base) + avisoQuase(s) + itensSacola(s) + complete() : sacolaVazia()}</div>
  ${s.itens.length ? `<footer>${s.sub > s.base ? `<p class="linha mini desc"><span>Descontos</span><strong>-${reais(s.sub - s.base)}</strong></p>` : ''}<p class="linha"><span>Subtotal</span><strong>${reais(s.base)}</strong></p>${s.problema ? '<button class="btn" disabled>Ajuste os itens</button>' : '<a class="btn" href="#/checkout/contato">Fechar pedido</a>'}<a class="link" href="#/carrinho">Ver carrinho completo</a></footer>` : ''}`;
}
function telaSacola() {
  const s = verSacola();
  return { titulo: 'Carrinho', aba: 'carrinho', curto: true, html: `<div class="larg pagina"><h1 class="titulo">Seu carrinho</h1>${!s.itens.length ? sacolaVazia() : `<div class="colunas"><div>${avisoQuase(s)}${itensSacola(s)}${complete()}</div><aside class="painel">${progresso(s.base)}${formCupom(s)}${totais(s)}${E.loja.pix ? `<p class="pix"><strong>${reais(noPix(s.base))} no Pix</strong>, sem contar o frete</p>` : ''}${s.problema ? '<p class="erro">Ajuste os itens marcados para continuar.</p><button class="btn" disabled>Fechar pedido</button>' : '<a class="btn" href="#/checkout/contato">Fechar pedido</a>'}<a class="link" href="#/produtos">Continuar comprando</a></aside></div>`}</div>` };
}

/* ---------- Checkout ---------- */
const PASSOS = [['contato', 'Contato', 'Quem está comprando?'], ['endereco', 'Endereço', 'Para onde vai?'], ['entrega', 'Entrega', 'Como você quer receber?'], ['revisao', 'Revisão', 'Tudo certo?']];
function lerCk() {
  let k = null; try { k = JSON.parse(localStorage.getItem('cheguei4:checkout')); } catch { /* recomeça */ }
  const u = usuarioAtual();
  k = k || { contato: null, endereco: null, retirada: false, opcao: '' };
  k.contato = k.contato || (u ? { nome: u.nome, email: u.email, telefone: u.telefone } : { nome: '', email: '', telefone: '' });
  k.endereco = k.endereco || { ...ENDERECO_VAZIO, ...(u?.enderecos[0] || { cep: meuCep() }) };
  return k;
}
const salvarCk = k => localStorage.setItem('cheguei4:checkout', JSON.stringify(k));
const opcoesCk = k => opcoesEntrega(k.retirada ? '' : k.endereco.cep, verSacola().base);
const valido = o => !Object.keys(o).length;
function passoMax(k) { return !valido(validarContato(k.contato)) ? 0 : !k.retirada && !valido(validarEndereco(k.endereco)) ? 1 : !opcoesCk(k).some(o => o.id === k.opcao) ? 2 : 3; }

function telaCheckout(passo) {
  const s = verSacola();
  if (!s.itens.length) return { titulo: 'Fechar pedido', html: `<div class="larg pagina"><h1 class="titulo">Fechar pedido</h1>${sacolaVazia()}</div>` };
  const k = lerCk(), u = usuarioAtual(), n = Math.min(Math.max(0, PASSOS.findIndex(x => x[0] === passo)), passoMax(k)), [id, nome, perg] = PASSOS[n];
  const op = opcoesCk(k).find(o => o.id === k.opcao), btn = '<button class="btn inteiro">Continuar</button>';
  const alterar = (p, t) => `<a class="link" href="#/checkout/${p}">Alterar<span class="so-leitor"> ${t}</span></a>`;
  const corpo = {
    contato: () => `<form class="form" data-f="ck-contato" novalidate>${u ? `<p class="inteiro">Comprando com a conta de <strong>${esc(u.nome)}</strong>.</p>` : '<p class="inteiro">Não precisa criar conta. Se já tem uma, <a href="#/entrar?volta=checkout/contato">entre aqui</a>.</p>'}
      ${campo('nome', 'Nome e sobrenome', k.contato.nome, { attr: 'autocomplete="name"' })}${campo('email', 'E-mail', k.contato.email, { tipo: 'email', attr: 'autocomplete="email"' })}${campo('telefone', 'Telefone com DDD', k.contato.telefone, { tipo: 'tel', attr: 'autocomplete="tel-national" data-mascara="telefone"' })}${btn}</form>`,
    endereco: () => `<form class="form" data-f="ck-endereco" novalidate><label class="marcar inteiro"><input type="checkbox" name="retirada" data-m="retirada" ${k.retirada ? 'checked' : ''}> Vou retirar na loja, sem frete</label>
      ${k.retirada ? `<p class="painel inteiro">Retirada na ${esc(E.loja.rua)}, ${esc(E.loja.cidade)}.</p>` : `${u?.enderecos.length ? `<div class="inteiro salvos">${u.enderecos.map(a => `<button type="button" class="btn claro mini" data-a="usar-end" data-id="${a.id}">Usar ${esc(a.rua)}, ${esc(a.numero)}</button>`).join('')}</div>` : ''}${camposEndereco(k.endereco)}${u ? '<label class="marcar inteiro"><input type="checkbox" name="guardar"> Guardar na minha conta</label>' : ''}`}${btn}</form>`,
    entrega: () => `<form class="form" data-f="ck-entrega" novalidate><fieldset class="fretes inteiro"><legend class="so-leitor">Forma de entrega</legend>${opcoesCk(k).map(o => `<label><input type="radio" name="opcao" data-m="opcao" value="${o.id}" ${o.id === k.opcao ? 'checked' : ''}><span><strong>${o.nome}</strong>${o.prazo}</span><strong>${o.preco ? reais(o.preco) : 'Grátis'}</strong></label>`).join('')}</fieldset><p class="erro inteiro" id="erro-form" role="alert"></p><p class="inteiro">Valores e prazos de frete simulados.</p>${btn}</form>`,
    revisao: () => `<div class="revisao"><section><h3>Contato</h3>${alterar('contato', 'contato')}<p>${esc(k.contato.nome)}<br>${esc(k.contato.email)}<br>${esc(k.contato.telefone)}</p></section>
      <section><h3>${op.id === 'retirada' ? 'Retirada' : 'Endereço'}</h3>${alterar('endereco', 'endereço')}<p>${op.id === 'retirada' ? `${esc(E.loja.rua)}<br>${esc(E.loja.cidade)}` : textoEndereco(k.endereco)}</p></section>
      <section><h3>Entrega</h3>${alterar('entrega', 'entrega')}<p>${op.nome}<br>${op.prazo}</p></section><p class="erro" id="erro-form" role="alert">${s.problema ? 'O estoque de um item mudou. <a href="#/carrinho">Conferir carrinho</a>' : ''}</p>
      <button class="btn" data-a="confirmar" ${s.problema ? 'disabled' : ''}>Confirmar e ir para o pagamento</button><p>O pagamento abre em uma página separada, também simulada.</p></div>`,
  }[id]();
  return { titulo: nome, limpo: true, html: `<div class="larg pagina"><h1 class="titulo">Fechar pedido</h1><ol class="passos">${PASSOS.map(([p, t], i) => `<li class="${i === n ? 'agora' : i < n ? 'feito' : ''}" ${i === n ? 'aria-current="step"' : ''}><span class="bola">${i < n ? icone('ok', 20) : i + 1}</span>${i < n ? `<a href="#/checkout/${p}">${t}</a>` : t}</li>`).join('')}</ol>
    <div class="colunas"><div><h2 class="sub">${perg}</h2>${corpo}</div><aside class="painel">${listaItens(s.itens.map(i => ({ qtd: i.qtd, nome: i.p.nome, varNome: i.v.nome, preco: valor(i.p, i.v) })))}${totais(s, n >= 2 && op ? op.preco : null)}<a class="link" href="#/carrinho">Alterar carrinho</a></aside></div></div>` };
}

/* ---------- Pagamento (imita um site externo) ---------- */
let metodo = 'pix';
function telaPagamento(cod) {
  const o = acharPedido(cod);
  return { titulo: 'Pagamento simulado', nu: true, html: `<div class="pag"><header><code>pagamento-simulado.exemplo</code><span>Site de pagamento (simulação)</span></header><main id="conteudo" tabindex="-1">${!o || o.status !== 'aguardando' ? `<h1>${o ? 'Este pedido não tem pagamento em aberto' : 'Pedido não encontrado'}</h1><a href="${o ? '#/pedido/' + o.codigo : '#/'}">${o ? 'Ver o pedido' : 'Voltar para a loja'}</a>` : `
    <p>Pedido ${o.codigo} em ${esc(E.loja.nome)}</p><h1 class="grande">${reais(o.total - (metodo === 'pix' ? descontoPix(o) : 0))}</h1>${o.pix && metodo === 'pix' ? `<p>Já com ${o.pix}% de desconto no Pix.</p>` : metodo === 'cartao' && parcelado(o.total) ? `<p>Em até ${parcelado(o.total)}.</p>` : ''}<fieldset><legend>Como você quer pagar?</legend>${[['pix', o.pix ? `Pix, ${o.pix}% off` : 'Pix'], ['cartao', 'Cartão']].map(([v, t]) => `<label><input type="radio" name="metodo" data-m="metodo" value="${v}" ${metodo === v ? 'checked' : ''}> ${t}</label>`).join('')}</fieldset>
    <p class="nota">${metodo === 'pix' ? 'No site de verdade, o QR Code e o código para copiar apareceriam aqui.' : 'No site de verdade, os dados do cartão seriam pedidos aqui. Nesta simulação não pedimos nenhum dado.'}</p>
    <h2>O que deve acontecer?</h2><button class="sim" data-a="pagar" data-id="${o.codigo}" data-v="aprovado">Simular aprovado</button><button data-a="pagar" data-id="${o.codigo}" data-v="pendente">Deixar pendente</button><button data-a="pagar" data-id="${o.codigo}" data-v="recusado">Simular recusado</button><a href="#/pedido/${o.codigo}">Voltar para a loja sem pagar</a>`}</main><p>Protótipo: nenhuma compra é real.</p></div>` };
}
function telaResultado(cod) {
  const o = acharPedido(cod); if (!o) return telaNada();
  const ver = `<a class="btn escuro" href="#/pedido/${o.codigo}">Acompanhar pedido</a>`, r = o.pag.status;
  const [cls, t, x, b] = o.status === 'cancelado' ? ['nao', 'Pedido cancelado', 'Este pedido não pode mais ser pago.', ver]
    : r === 'aprovado' ? ['sim', 'Pagamento aprovado', ehRetirada(o) ? 'Vamos separar tudo e avisar quando der para retirar.' : 'Agora é com a gente: vamos separar e embalar tudo.', ver]
    : r === 'recusado' ? ['nao', 'O pagamento não passou', 'Nada foi cobrado, e seus produtos continuam reservados. Tente de novo ou escolha outra forma de pagar.', `<a class="btn" href="#/pagamento/${o.codigo}">Tentar de novo</a><a class="btn claro" href="#/pedido/${o.codigo}">Ver o pedido</a>`]
    : ['espera', 'Pagamento em análise', 'Seus produtos estão reservados. Quando o pagamento for confirmado, o pedido segue para a separação.', ver + `<a class="btn claro" href="#/pagamento/${o.codigo}">Voltar ao pagamento</a>`];
  return { titulo: t, html: `<div class="resultado ${cls}"><img src="${logo()}" alt="" width="400" height="400">${cls === 'sim' ? bolinhas('OBA!') : ''}<h1 class="titulo">${t}</h1><p>${x}</p><p>Pedido <strong>${o.codigo}</strong>, total de <strong>${reais(o.total)}</strong></p><div class="acoes">${b}</div></div>` };
}

/* ---------- Acompanhar pedido ---------- */
const DICAS = { aguardando: 'Reservamos seus produtos.', pago: 'Pagamento confirmado.', separando: 'Estamos separando seus produtos.', pronto: 'Tudo embalado.', enviado: 'Seu pacote está a caminho.', entregue: 'Aproveite!' };
function linhaDoTempo(o) {
  if (o.status === 'cancelado') return `<div class="painel"><h2 class="sub">Pedido cancelado</h2><p>Os produtos voltaram para o estoque.${o.pag.status === 'reembolsado' ? ' O valor pago foi devolvido (simulação).' : ' Nada foi cobrado.'}</p></div>`;
  const l = etapas(o), n = l.indexOf(o.status);
  return `<ol class="tempo">${l.map((s, i) => { const h = o.hist.find(x => x.status === s); return `<li class="${i < n ? 'feito' : i === n ? 'agora' : ''}" ${i === n ? 'aria-current="step"' : ''}><span class="bola">${i <= n ? icone('ok', 22) : i + 1}</span><div><strong>${i === 0 && n > 0 ? 'Pedido feito' : nomeStatus(o, s)}</strong>${i === n ? `<p>${DICAS[s]}</p>` : ''}${h ? `<time>${dataHora(h.em)}</time>` : ''}</div></li>`; }).join('')}</ol>`;
}
function detalhePedido(o, meu) {
  return `<p class="lide">Feito em ${dataHora(o.criado)}. Situação: <strong>${nomeStatus(o)}</strong></p><div class="colunas"><div class="pilha">
    ${o.status === 'aguardando' ? `<div class="painel pilha"><p>${{ recusado: 'O último pagamento não passou.', pendente: 'O pagamento está em análise.' }[o.pag.status] || 'Falta só o pagamento.'} Seus produtos estão reservados.</p><a class="btn" href="#/pagamento/${o.codigo}">Ir para o pagamento</a>${meu ? `<button class="link" data-a="cli-cancelar" data-id="${o.codigo}">Cancelar pedido</button>` : ''}</div>` : ''}
    ${o.pag.status === 'reembolsado' && o.status !== 'cancelado' ? '<p class="painel">O valor deste pedido foi devolvido (simulação).</p>' : ''}${linhaDoTempo(o)}
    ${o.envio.rastreio ? `<div class="rastreio"><h2>Código de rastreio</h2><strong>${esc(o.envio.rastreio)}</strong></div>` : ''}</div>
    <aside class="painel">${listaItens(o.itens)}${totais(o, o.envio.opcao.preco, o.desconto)}<p><strong>${o.envio.opcao.nome}</strong><br>${o.endereco ? (meu ? textoEndereco(o.endereco) : `Para ${esc(o.endereco.cidade)}, ${esc(o.endereco.uf)}`) : `${esc(E.loja.rua)}, ${esc(E.loja.cidade)}`}</p>${meu ? `<button class="btn escuro" data-a="de-novo" data-id="${o.codigo}">Comprar de novo</button>` : ''}</aside></div>`;
}
const telaAcompanhar = () => ({ titulo: 'Acompanhar pedido', curto: true, volta: true, html: `<div class="larg pagina estreita"><h1 class="titulo">Cadê meu pedido?</h1><form class="form" data-f="achar" novalidate>${campo('codigo', 'Código do pedido', '', { attr: 'autocomplete="off" placeholder="CHG-1002"' })}<button class="btn inteiro">Procurar</button></form><p>Para testar um pedido já enviado, use <strong>CHG-1002</strong>.</p></div>` });
function telaPedido(cod) {
  const o = acharPedido(cod);
  if (!o) return { titulo: 'Pedido não encontrado', curto: true, volta: true, html: `<div class="larg pagina"><h1 class="titulo">Não achamos esse pedido</h1>${vazio('Confira o código', 'Se a demonstração foi reiniciada, os pedidos feitos antes foram apagados.', '#/acompanhar', 'Procurar outro código')}</div>` };
  return { titulo: 'Pedido ' + o.codigo, curto: true, volta: true, html: `<div class="larg pagina"><h1 class="titulo">Pedido ${o.codigo}</h1>${detalhePedido(o, false)}</div>` };
}

/* ---------- Textos ---------- */
const texto = (t, corpo, exemplo = true) => ({ titulo: t, curto: true, volta: true, html: `<div class="larg pagina estreita texto"><h1 class="titulo">${t}</h1>${exemplo ? '<p><span class="etiqueta">Texto de exemplo</span> A dona precisa revisar antes de publicar a loja de verdade.</p>' : ''}${corpo}</div>` });
const telaTrocas = () => texto('Trocas e devoluções', '<h2>Mudou de ideia?</h2><p>Em compras pela internet, você pode desistir em até 7 dias depois de receber o produto.</p><h2>Chegou com defeito</h2><p>Fale com a gente e informe o código do pedido. Combinamos a troca ou a devolução do valor.</p><h2>Como o produto deve voltar</h2><p>Sem uso, com a embalagem e os acessórios.</p>');
const telaPrivacidade = () => texto('Privacidade', '<h2>O que pedimos</h2><p>Nome, e-mail, telefone e endereço, só para entregar o pedido e avisar sobre ele.</p><h2>Dados do cartão</h2><p>Ficam com o site de pagamento. A loja não tem acesso.</p><h2>Neste protótipo</h2><p>Tudo o que você digita fica só neste navegador e some ao usar "Reiniciar demonstração".</p>');
const telaContato = () => { const l = E.loja; return texto('Vem ver de perto', `<img class="fachada-foto" src="img/loja/fachada.jpg" alt="Fachada rosa da loja" width="900" height="900"><h2>Na loja</h2><p>${esc(l.rua)}, ${esc(l.cidade)}, ${esc(l.uf)}<br>${esc(l.horario)}</p><p><a class="btn" target="_blank" rel="noreferrer" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${l.rua}, ${l.cidade} ${l.uf}`)}">Abrir no mapa</a></p><h2>Telefone</h2><p><a href="tel:+55${digitos(l.telefone)}">${esc(l.telefone)}</a></p><h2>Instagram</h2><p>${linkInsta()}</p>`, false); };
const linkInsta = () => `<a target="_blank" rel="noreferrer" href="https://www.instagram.com/${encodeURIComponent(E.loja.instagram.replace('@', ''))}/">${esc(E.loja.instagram)}</a>`;
const telaNada = () => texto('Não achamos esta página', '<p>O endereço pode estar errado, ou o produto saiu da loja.</p><p><a class="btn" href="#/produtos">Ver produtos</a></p>', false);
