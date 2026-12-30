// Catálogo montado com o que aparece no Instagram @cheguei.loja, mais ilustrações.
// Clientes, pedidos, estoque e a maioria dos preços são inventados (marca X = preço visto no Instagram).
const ROSA = '#F0288C', AZUL = '#5BC4F0', PRETO = '#1A1A1A';

/* ---------- Ilustrações (c = cor principal, a = cor de apoio) ---------- */
const BRILHO = 'rgba(255,255,255,.55)';
const FORMAS = {
  batom: (c, a) => `<path d="M80 92V54c0-14 22-30 40-32v70z" fill="${c}"/><path d="M88 84V58c0-6 5-12 11-17v43z" fill="${BRILHO}"/><rect x="74" y="88" width="52" height="28" rx="4" fill="#fff"/><rect x="66" y="112" width="68" height="70" rx="8" fill="${a}"/><rect x="66" y="126" width="68" height="8" fill="${c}"/>`,
  gloss: (c, a) => `<rect x="80" y="18" width="40" height="78" rx="10" fill="${a}"/><rect x="86" y="90" width="28" height="14" fill="#fff"/><rect x="74" y="100" width="52" height="84" rx="14" fill="${c}"/><rect x="83" y="110" width="9" height="58" rx="4.5" fill="${BRILHO}"/><circle cx="110" cy="150" r="7" fill="#fff"/>`,
  base: (c, a) => `<path d="M84 40h40a8 8 0 0 1 8 8v4H92v16H84z" fill="${PRETO}"/><rect x="80" y="58" width="40" height="22" rx="4" fill="${PRETO}"/><rect x="58" y="78" width="84" height="106" rx="18" fill="${c}"/><rect x="58" y="112" width="84" height="42" fill="#fff"/><circle cx="100" cy="133" r="12" fill="${a}"/><rect x="67" y="88" width="8" height="18" rx="4" fill="${BRILHO}"/>`,
  rimel: (c, a) => `<g transform="rotate(-14 66 100)"><rect x="50" y="18" width="34" height="80" rx="10" fill="${c}"/><rect x="64" y="96" width="6" height="28" fill="${PRETO}"/><path d="M58 122h18l3 10-3 10 2 10-3 10 1 10-9 10-9-10 1-10-3-10 2-10-3-10z" fill="${PRETO}"/></g><rect x="112" y="66" width="38" height="118" rx="12" fill="${c}"/><rect x="112" y="66" width="38" height="16" rx="6" fill="${a}"/><rect x="120" y="92" width="7" height="76" rx="3.5" fill="${BRILHO}"/>`,
  paleta: (c, a) => `<path d="M36 28h128a10 10 0 0 1 10 10v58H26V38a10 10 0 0 1 10-10z" fill="${c}"/><rect x="38" y="40" width="124" height="46" rx="5" fill="#CFEDFB"/><path d="M54 86l34-46h20L74 86z" fill="#fff"/><rect x="22" y="98" width="156" height="78" rx="12" fill="${c}"/>${['#F7B7C8', a, '#C75B4A', '#7A3B2E', '#F6D9A8', '#E5337E', '#9A5B8F', '#4A2B2B'].map((k, i) => `<rect x="${33 + (i % 4) * 34.5}" y="${107 + (i >> 2) * 31}" width="30" height="27" rx="6" fill="${k}"/>`).join('')}`,
  blush: (c, a) => `<circle cx="78" cy="76" r="54" fill="${a}"/><circle cx="78" cy="76" r="42" fill="#CFEDFB"/><path d="M50 92l40-52 16 10-38 52z" fill="#fff"/><circle cx="122" cy="126" r="56" fill="${a}"/><circle cx="122" cy="126" r="44" fill="${c}"/><path d="M100 126c0-16 22-16 22 0 0-16 22-16 22 0 0 14-22 26-22 26s-22-12-22-26z" fill="${BRILHO}"/>`,
  delineador: (c, a) => `<path d="M32 158c30-34 74-44 120-28-34-4-66 4-92 26z" fill="${a}"/><g transform="rotate(38 110 84)"><rect x="96" y="2" width="28" height="98" rx="10" fill="${c}"/><rect x="96" y="92" width="28" height="10" fill="#fff"/><path d="M98 102h24l-8 26-4 16-4-16z" fill="${a}"/><rect x="102" y="14" width="6" height="66" rx="3" fill="${BRILHO}"/></g>`,
  splash: (c, a) => `<rect x="78" y="14" width="44" height="42" rx="8" fill="${a}"/><rect x="86" y="54" width="28" height="12" fill="#fff"/><path d="M84 64h32c18 6 24 18 24 34v72a14 14 0 0 1-14 14H74a14 14 0 0 1-14-14V98c0-16 6-28 24-34z" fill="${c}"/><rect x="60" y="106" width="80" height="50" fill="#fff"/><path d="M100 114c12 14 18 20 18 28a18 18 0 0 1-36 0c0-8 6-14 18-28z" transform="translate(20 27) scale(.8)" fill="${a}"/><rect x="69" y="84" width="8" height="18" rx="4" fill="${BRILHO}"/>`,
  perfume: (c, a) => `<circle cx="100" cy="34" r="22" fill="${a}"/><rect x="86" y="52" width="28" height="18" fill="#fff"/><path d="M64 68h72l34 40-24 70a8 8 0 0 1-8 6H62a8 8 0 0 1-8-6l-24-70z" fill="${c}"/><path d="M64 68l36 40H30z" fill="${BRILHO}"/><path d="M100 108l36-40 34 40z" fill="rgba(255,255,255,.25)"/><rect x="74" y="124" width="52" height="34" rx="17" fill="#fff"/><path d="M88 141c0-9 12-9 12 0 0-9 12-9 12 0 0 7-12 13-12 13s-12-6-12-13z" fill="${a}"/>`,
  shampoo: (c, a) => `<path d="M94 38V20h34a8 8 0 0 1 8 8v4h-28v6z" fill="${PRETO}"/><rect x="82" y="36" width="36" height="20" rx="5" fill="${PRETO}"/><rect x="58" y="54" width="84" height="130" rx="14" fill="${c}"/><path d="M58 92h84v58H58z" fill="#fff"/><path d="M72 136c0-30 14-30 14-14s14 16 14 0 14-16 14 0 14 14 14-10" fill="none" stroke="${a}" stroke-width="9" stroke-linecap="round"/>`,
  pote: (c, a) => `<rect x="30" y="50" width="140" height="42" rx="12" fill="${a}"/><path d="M38 92h124v60a26 26 0 0 1-26 26H64a26 26 0 0 1-26-26z" fill="${c}"/><rect x="38" y="108" width="124" height="40" fill="#fff"/><circle cx="78" cy="128" r="10" fill="${a}"/><circle cx="100" cy="128" r="10" fill="${PRETO}"/><circle cx="122" cy="128" r="10" fill="${a}"/><rect x="44" y="60" width="44" height="8" rx="4" fill="${BRILHO}"/>`,
  oleo: (c, a) => `<path d="M86 40c0-30 28-30 28 0v16H86z" fill="#FF7DB8"/><rect x="78" y="52" width="44" height="26" rx="5" fill="${a}"/><path d="M80 78h40c16 6 26 16 26 34v56a16 16 0 0 1-16 16H70a16 16 0 0 1-16-16v-56c0-18 10-28 26-34z" fill="${c}"/><path d="M100 100c18 22 24 30 24 42a24 24 0 0 1-48 0c0-12 6-20 24-42z" fill="#fff"/><path d="M100 124c8 10 11 14 11 20a11 11 0 0 1-22 0c0-6 3-10 11-20z" fill="${c}"/>`,
  escova: (c, a) => `<g transform="rotate(32 100 100)"><rect x="86" y="108" width="28" height="86" rx="14" fill="${c}"/><rect x="58" y="6" width="84" height="112" rx="42" fill="${c}"/><rect x="69" y="18" width="62" height="88" rx="31" fill="${a}"/>${[34, 52, 70, 88].map(y => [84, 100, 116].map(x => `<circle cx="${x}" cy="${y}" r="4.5" fill="#fff"/>`).join('')).join('')}</g>`,
  bisnaga: (c, a) => `<path d="M50 18h100l-14 128H64z" fill="${c}"/><rect x="46" y="14" width="108" height="14" rx="4" fill="#fff"/><rect x="66" y="146" width="68" height="38" rx="8" fill="${a}"/><circle cx="100" cy="84" r="27" fill="#fff"/><path d="M100 66c14 4 18 14 16 24-2 8-9 12-16 12s-14-4-16-12c-2-10 2-20 16-24z" fill="${c}"/><path d="M100 66c4-8 12-10 18-8-2 8-10 12-18 8z" fill="${PRETO}"/>`,
  sabonete: (c, a) => `<rect x="34" y="120" width="132" height="56" rx="22" fill="${a}"/><rect x="44" y="72" width="122" height="56" rx="22" fill="#fff"/><rect x="30" y="26" width="132" height="54" rx="22" fill="${c}"/><rect x="58" y="40" width="76" height="26" rx="13" fill="none" stroke="#fff" stroke-width="5"/><path d="M92 26h14v150H92z" fill="${PRETO}"/><path d="M99 24c-24-22-40 4 0 4 40 0 24-26 0-4z" fill="${PRETO}"/>`,
  bolsa: (c, a) => `<path d="M48 92C48 0 152 0 152 92" fill="none" stroke="${a}" stroke-width="9"/><rect x="26" y="82" width="148" height="98" rx="20" fill="${c}"/><path d="M26 100a18 18 0 0 1 18-18h112a18 18 0 0 1 18 18c0 28-34 42-74 42s-74-14-74-42z" fill="rgba(0,0,0,.16)"/><circle cx="100" cy="140" r="14" fill="#fff"/><circle cx="100" cy="140" r="6" fill="${a}"/>`,
  necessaire: (c, a) => `<path d="M46 70h108c18 0 26 22 26 58 0 34-10 50-28 50H48c-18 0-28-16-28-50 0-36 8-58 26-58z" fill="${c}"/><path d="M40 74c10-26 110-26 120 0" fill="none" stroke="${PRETO}" stroke-width="9" stroke-linecap="round"/><path d="M154 78l14 26" stroke="${a}" stroke-width="9" stroke-linecap="round"/>${[[58, 112], [100, 108], [142, 126], [78, 146], [120, 152], [44, 148]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#fff"/>`).join('')}`,
  presilha: (c, a) => `<circle cx="100" cy="84" r="17" fill="${a}"/><path d="M94 74C84 38 42 34 26 62c-10 18-6 40 0 60 4 8 12 6 12-2 0-12 4-18 10-18-2 14 0 26 4 38 4 8 12 6 12-2 0-14 4-24 10-26 0 14 2 24 6 32 4 6 12 4 12-4z" fill="${c}"/><path d="M106 74c10-36 52-40 68-12 10 18 6 40 0 60-4 8-12 6-12-2 0-12-4-18-10-18 2 14 0 26-4 38-4 8-12 6-12-2 0-14-4-24-10-26 0 14-2 24-6 32-4 6-12 4-12-4z" fill="${c}"/>`,
  espelho: (c, a) => `<circle cx="76" cy="70" r="52" fill="${c}"/><circle cx="76" cy="70" r="40" fill="#DDF3FC"/><path d="M48 84l40-48 14 10-40 48z" fill="#fff"/><circle cx="122" cy="130" r="54" fill="${c}"/><circle cx="122" cy="130" r="40" fill="${a}"/><path d="M98 130c0-19 24-19 24 0 0-19 24-19 24 0 0 14-24 28-24 28s-24-14-24-28z" fill="#fff"/>`,
  unhas: (c, a) => `<rect x="34" y="16" width="132" height="168" rx="16" fill="${a}"/><rect x="46" y="54" width="108" height="118" rx="10" fill="#fff"/>${[0, 1, 2, 3, 4, 5].map(i => { const x = 56 + (i % 3) * 32, y = 62 + (i > 2 ? 54 : 0); return `<path d="M${x} ${y + 46}V${y + 20}c0-26 24-26 24 0v26c0 6-24 6-24 0z" fill="${c}"/><rect x="${x + 5}" y="${y + 14}" width="4" height="24" rx="2" fill="${BRILHO}"/>`; }).join('')}<rect x="70" y="30" width="60" height="10" rx="5" fill="#fff"/>`,
  cilios: (c, a) => `<rect x="18" y="38" width="164" height="124" rx="16" fill="${a}"/><rect x="30" y="66" width="140" height="84" rx="10" fill="#fff"/>${[64, 136].map(x => `<g fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"><path d="M${x - 26} 118q26 20 52 0"/>${[-24, -14, -4, 6, 16, 25].map(d => `<path d="M${x + d} ${126 - Math.abs(d) / 4}q${d / 6} -18 ${d / 2.4} -${36 - Math.abs(d) / 3}"/>`).join('')}</g>`).join('')}`,
  anel: (c, a) => `<circle cx="100" cy="124" r="50" fill="none" stroke="${c}" stroke-width="15"/><path d="M64 102a43 43 0 0 1 40-21" fill="none" stroke="${BRILHO}" stroke-width="5" stroke-linecap="round"/><path d="M72 40l14-18h28l14 18-28 38z" fill="${a}"/><path d="M72 40h56l-28 38z" fill="${BRILHO}"/>`,
  kit: (c, a) => `<rect x="18" y="30" width="164" height="146" rx="16" fill="${c}"/><rect x="30" y="42" width="140" height="122" rx="8" fill="#fff"/><rect x="40" y="72" width="34" height="84" rx="5" fill="#FFE3F1"/><circle cx="57" cy="128" r="11" fill="${a}"/><path d="M50 118q7-9 14 0z" fill="#4CA64C"/><rect x="84" y="92" width="34" height="64" rx="8" fill="${a}"/><rect x="92" y="74" width="18" height="20" rx="4" fill="${PRETO}"/><rect x="90" y="110" width="22" height="26" fill="#fff"/><rect x="128" y="62" width="32" height="94" rx="5" fill="#FFD45C"/><rect x="128" y="86" width="32" height="40" fill="${a}"/>`,
  pincel: (c, a) => `<g transform="rotate(28 100 100)"><path d="M66 62c0-32 16-52 34-52s34 20 34 52l-12 26H78z" fill="${a}"/><rect x="80" y="84" width="40" height="28" rx="4" fill="#fff"/><path d="M84 110h32l-6 78a10 10 0 0 1-20 0z" fill="${c}"/><rect x="93" y="118" width="5" height="56" rx="2.5" fill="${BRILHO}"/></g>`,
  sache: (c, a) => `<path d="M46 18h108l-5 8 5 8v132l-5 8 5 8H46l5-8-5-8V34l5-8z" fill="${c}"/><circle cx="100" cy="92" r="38" fill="#fff"/><path d="M78 92c0-32 44-32 44 0 0 20-12 30-22 30s-22-10-22-30z" fill="${a}"/><circle cx="91" cy="90" r="4" fill="#fff"/><circle cx="109" cy="90" r="4" fill="#fff"/><path d="M93 106q7 6 14 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="66" y="144" width="68" height="12" rx="6" fill="#fff"/>`,
};
const NOMES_FORMAS = { batom: 'Batom', gloss: 'Gloss', base: 'Base', rimel: 'Máscara de cílios', paleta: 'Paleta', blush: 'Blush', delineador: 'Delineador', splash: 'Body splash', perfume: 'Perfume', shampoo: 'Shampoo', pote: 'Pote de creme', oleo: 'Óleo', escova: 'Escova', bisnaga: 'Bisnaga', sabonete: 'Sabonete', bolsa: 'Bolsa', necessaire: 'Necessaire', presilha: 'Presilha', espelho: 'Espelho', unhas: 'Unhas postiças', cilios: 'Cílios postiços', anel: 'Anel', kit: 'Kit', pincel: 'Pincel', sache: 'Sachê' };

/** Desenho ou foto do produto. vista: 'frente', 'dupla' ou 'perto'. */
function figura(p, { tom, vista = 'frente', alt = '' } = {}) {
  if (p.foto) return `<img class="foto" src="${esc(p.foto)}" alt="${esc(alt)}">`;
  const c = tom || p.cor;
  const a = p.apoio.toUpperCase() === c.toUpperCase() ? (c.toUpperCase() === PRETO ? ROSA : PRETO) : p.apoio;
  const d = (FORMAS[p.forma] || FORMAS.bolsa)(esc(c), esc(a));
  const g = vista === 'dupla' ? `<g transform="translate(-14 36) rotate(-10 70 90) scale(.74)">${d}</g><g transform="translate(64 14) rotate(12 70 90) scale(.74)">${d}</g>`
    : vista === 'perto' ? `<g transform="translate(-85 -105) scale(1.85)">${d}</g>` : d;
  return `<svg viewBox="0 0 200 200" ${alt ? `role="img" aria-label="${esc(alt)}"` : 'aria-hidden="true"'}>${g}</svg>`;
}

/* ---------- Categorias e produtos ---------- */
const CATEGORIAS_EXEMPLO = [
  { id: 'maquiagem', nome: 'Maquiagem', frase: 'Boca, olhos e pele', forma: 'batom', foto: 'img/produtos/blush-max-love.jpg', ativa: true },
  { id: 'skincare', nome: 'Skincare', frase: 'Limpar, tratar e iluminar', forma: 'sache', foto: 'img/loja/skincare.jpg', ativa: true },
  { id: 'unhas', nome: 'Unhas e Cílios', frase: 'Pronta em minutos', forma: 'unhas', foto: 'img/loja/unhas.jpg', ativa: true },
  { id: 'bolsas', nome: 'Bolsas e Acessórios', frase: 'O toque final', forma: 'bolsa', foto: 'img/loja/bolsas.jpg', ativa: true },
  { id: 'corpo', nome: 'Corpo e Cabelo', frase: 'Pele macia e fios no lugar', forma: 'splash', foto: 'img/produtos/body-splash.jpg', ativa: true },
  { id: 'presentes', nome: 'Kits e Presentes', frase: 'Para dar ou se dar', forma: 'kit', foto: 'img/loja/kits.jpg', ativa: true },
];
// Atalhos da página inicial, com as capas dos destaques do Instagram.
const ATALHOS = [
  ['Tudo por R$ 10', 'img/loja/dez.jpg', 'preco=10'], ['Bases', 'img/loja/bases.jpg', 'busca=base'],
  ['Necessaires', 'img/loja/necessaire.jpg', 'busca=necessaire'], ['Bijuteria', 'img/loja/bijuteria.jpg', 'busca=bijuteria'],
];

// [nome, categoria, forma, cor, apoio, descrição, detalhes, rótulo, variações [nome, centavos, estoque, tom], marcas, foto]
// marcas: D = destaque, N = novidade, X = preço visto no Instagram (os outros são de exemplo)
const F = 'img/produtos/', DOURADO = '#D9A93A';
const PRODUTOS_EXEMPLO = [
  ['Blush Matte Max Love', 'maquiagem', 'blush', '#E58A8A', PRETO, 'Blush compacto de acabamento matte, com tampa transparente para achar a cor na hora.', ['Marca: Max Love', 'Acabamento matte', 'Embalagem compacta'], 'Tom', [['Rosa', 1990, 14, '#E08A90'], ['Malva', 1990, 9, '#8E5F66'], ['Pêssego', 1990, 2, '#E3A184'], ['Coral', 1990, 0, '#E4736B']], 'D', F + 'blush-max-love.jpg'],
  ['Corretivo Líquido Vegano Max Love', 'maquiagem', 'gloss', '#C99A6E', PRETO, 'Corretivo líquido vegano, com vários tons para acertar o da sua pele.', ['Marca: Max Love', 'Efeito matte e longa duração', 'Secagem rápida, oil free'], 'Tom', [['Claro', 1990, 11, '#E6C29C'], ['Médio', 1990, 6, '#C08A5C'], ['Escuro', 1990, 8, '#6E4528']], 'D', F + 'corretivo-vegano.jpg'],
  ['Base Líquida Coração', 'maquiagem', 'base', '#C68F5F', '#F4B9C4', 'A base do frasco rosa com coração na frente, em quatro tons.', ['Textura líquida', 'Tons 06, 08, 09 e 12'], 'Tom', [['06', 3990, 5, '#D9AE78'], ['08', 3990, 7, '#D6A56A'], ['09', 3990, 3, '#B98150'], ['12', 3990, 6, '#A9713F']], 'DN', F + 'base-coracao.jpg'],
  ['Base em Bastão Ruby Rose', 'maquiagem', 'batom', '#D9A47A', '#F4B9C4', 'Um bastão que serve de base, corretivo e contorno. Prático para levar na bolsa.', ['Marca: Ruby Rose', '3 em 1: base, corretivo e contorno', 'Formato bastão'], 'Tom', [['Claro', 2990, 12, '#EBC6A0'], ['Médio', 2990, 6, '#C98F62'], ['Escuro', 2990, 3, '#7B4B2C']], 'D', F + 'base-bastao.jpg'],
  ['Paleta de Sombras Febella', 'maquiagem', 'paleta', PRETO, '#FF8A5B', 'Tons quentes, rosados e um toque de glitter para ir do dia à festa.', ['Marca: Febella', 'Cores opacas e com brilho', 'Tampa transparente'], 'Versão', [['Única', 3990, 7]], 'DN', F + 'paleta-febella.jpg'],
  ['Pó Iluminador e Bronzeador Max Love', 'maquiagem', 'blush', '#C98F4E', PRETO, 'Iluminador e bronzeador juntos, com espelho para retocar onde estiver.', ['Marca: Max Love', 'Conteúdo: 11 g', 'Com espelho'], 'Versão', [['Única', 2990, 8]], '', F + 'po-bronzeador.jpg'],
  ['Pó Iluminador Mil Folhas', 'maquiagem', 'blush', '#E2BE93', PRETO, 'Pó compacto que dá um ponto de luz no rosto.', ['Linha: Mil Folhas', 'Embalagem compacta'], 'Tom', [['Champanhe', 1990, 15, '#E3C9A6'], ['Dourado', 1990, 4, '#D7A877']], '', F + 'po-mil-folhas.jpg'],
  ['Matte Blush Yusa', 'maquiagem', 'blush', '#F06A8A', '#E9E9E9', 'Blush mosaico: vários tons na mesma peça, para usar juntos ou separados.', ['Marca: Yusa', 'Acabamento matte', 'Mosaico de cores'], 'Tom', [['Rosa', 2490, 10, '#F0628A'], ['Bronze', 2490, 6, '#B9805F']], 'D', F + 'blush-yusa.jpg'],
  ['Fixador de Maquiagem Ruby Rose', 'maquiagem', 'splash', PRETO, '#E59A6B', 'Borrife no fim para a make durar mais.', ['Marca: Ruby Rose', 'Em spray'], 'Versão', [['Única', 2990, 9]], 'D', F + 'fixador-ruby-rose.jpg'],
  ['Bruma Iluminadora Gold Phállebeauty', 'skincare', 'splash', '#F7D9A8', '#FF7DB8', 'Bruma em spray que ilumina, hidrata e tonifica a pele.', ['Marca: Phállebeauty', 'Ilumina, hidrata e tonifica', 'Em spray'], 'Versão', [['Única', 3490, 8]], 'D', F + 'bruma-gold.jpg'],
  ['Máscara Facial em Sachê', 'skincare', 'sache', DOURADO, PRETO, 'Um momento de cuidado em casa. Leve mais de uma para variar.', ['Em sachê', 'Siga o tempo de uso da embalagem'], 'Tipo', [['Gold', 1000, 16, DOURADO], ['Pepino', 1000, 13, '#2E9E57']], '', F + 'mascara-facial.jpg'],
  ['Mousse de Limpeza Beautyloo', 'skincare', 'splash', '#7A5BD0', '#CFEDFB', 'Mousse para limpar o rosto, com escovinha de silicone na própria tampa.', ['Mousse Beautyloo', 'Escovinha na tampa'], 'Versão', [['Única', 3490, 6]], 'DN', F + 'mousse.jpg'],
  ['Cílios Postiços Sabrina Sato', 'unhas', 'cilios', PRETO, '#E3B878', 'Par de cílios para dar volume ao olhar em poucos minutos.', ['Linha: Sabrina Sato', 'Contém 1 par', 'Dá para usar mais de uma vez, com cuidado'], 'Versão', [['Única', 1000, 13]], 'D', F + 'cilios.jpg'],
  ['Gloss Labial Volumoso', 'maquiagem', 'gloss', '#E3262E', PRETO, 'Gloss com brilho e efeito de lábios mais cheios.', ['Efeito volumoso', 'Com aplicador'], 'Versão', [['Única', 1990, 8]], 'N', F + 'gloss.jpg'],
  ['Pincel de Rosto', 'maquiagem', 'pincel', DOURADO, '#F6DCC4', 'Pincel macio para espalhar pó, blush e iluminador.', ['Cerdas macias', 'Para pó e blush'], 'Versão', [['Único', 2490, 6]], '', F + 'pincel.jpg'],
  ['Máscara de Cílios', 'maquiagem', 'rimel', DOURADO, PRETO, 'Máscara preta para dar volume e definir os cílios.', ['Cor preta', 'Efeito volume'], 'Cor', [['Preta', 2490, 10, PRETO]], '', F + 'mascara-cilios.jpg'],
  ['Unhas Postiças', 'unhas', 'unhas', '#F58BB4', ROSA, 'Unhas prontas para colar. Escolha o modelo e saia de mão feita.', ['Vários modelos', 'Prontas para aplicar'], 'Modelo', [['Rosa', 1990, 12, '#F58BB4'], ['Preta', 1990, 7, PRETO], ['Holográfica', 1990, 4, '#B9C6E8']], 'DN', F + 'unhas.jpg'],
  ['Lápis de Olho', 'maquiagem', 'delineador', '#4A4A4A', PRETO, 'Lápis para contornar ou esfumar o olhar.', ['Cor preta', 'Dá para apontar'], 'Cor', [['Preto', 1000, 19, PRETO]], '', F + 'lapis.jpg'],
  ['Kit Skincare Frutas', 'presentes', 'kit', '#F58BC0', '#D81E4A', 'Quatro produtos de cuidado para o rosto em uma caixa pronta para presente.', ['Kit com 4 itens', 'Tema de frutas', 'Já vem na caixa'], 'Versão', [['Único', 4500, 5]], 'DX', F + 'kit-frutas.jpg'],
  ['Vale-presente Cheguei!', 'presentes', 'kit', ROSA, PRETO, 'Para presentear sem errar: quem ganha escolhe qualquer produto da loja.', ['Vale para qualquer produto', 'Na loja, você escolhe o valor'], 'Valor', [['R$ 30', 3000, 20], ['R$ 60', 6000, 20], ['R$ 100', 10000, 20]], 'DX', F + 'vale-presente.jpg'],
  ['Bolsa Matelassê', 'bolsas', 'bolsa', PRETO, DOURADO, 'Bolsa pequena de matelassê com fecho dourado, para usar de dia ou à noite.', ['Matelassê', 'Fecho dourado'], 'Cor', [['Preta', 11990, 4, PRETO], ['Caramelo', 11990, 5, '#9A5A3A'], ['Nude', 11990, 1, '#C9AE95']], 'D', F + 'bolsa-matelasse.jpg'],
  ['Necessaire', 'bolsas', 'necessaire', '#F3A6D0', ROSA, 'Para organizar a make em casa, na bolsa ou na viagem.', ['Fecho com zíper', 'Vários modelos'], 'Modelo', [['Holográfica', 3490, 8, '#E7B9E6'], ['Estampada', 3490, 6, '#3A4C9A'], ['Com pompom', 3490, 2, '#FF7DB8']], 'D', F + 'necessaire.jpg'],
  ['Anel', 'bolsas', 'anel', DOURADO, '#CFEDFB', 'Bijuteria para usar sozinha ou combinar com outros anéis.', ['Bijuteria', 'Modelos variados na loja'], 'Cor', [['Dourado', 1500, 20, DOURADO], ['Prateado', 1500, 16, '#B8BDC4']], 'X', F + 'anel.jpg'],
  ['Bolsa Transversal', 'bolsas', 'bolsa', '#F4A9BE', PRETO, 'Bolsa pequena de alça comprida, do tamanho certo para o essencial.', ['Alça transversal', 'Tamanho pequeno'], 'Cor', [['Rosa', 9990, 9, '#F4A9BE'], ['Prata', 9990, 3, '#B8BDC4'], ['Azul-petróleo', 9990, 4, '#17657A']], '', F + 'bolsa-rosa.jpg'],
  ['Sérum Facial', 'skincare', 'oleo', '#F2A93B', PRETO, 'Poucas gotas antes do hidratante, na rotina do dia ou da noite.', ['Frasco com conta-gotas', 'Teste antes em uma área pequena'], 'Versão', [['Única', 2990, 9]], 'N', F + 'serum.jpg'],
  ['Body Splash', 'corpo', 'splash', '#FF9FC4', ROSA, 'Perfume leve para o corpo todo, bom para depois do banho.', ['Fragrância leve', 'Em spray'], 'Versão', [['Única', 2990, 10]], '', F + 'body-splash.jpg'],
  ['Creme Corporal', 'corpo', 'bisnaga', '#FFB08A', ROSA, 'Hidratação para o dia a dia, com perfume suave.', ['Use depois do banho'], 'Versão', [['Única', 2490, 12]], '', F + 'creme-corporal.jpg'],
  ['Óleo Capilar', 'corpo', 'oleo', '#B5561F', PRETO, 'Para finalizar e alinhar as pontas depois de secar.', ['Use poucas gotas nas pontas'], 'Versão', [['Única', 2990, 6]], '', F + 'oleo.jpg'],
];

// Os produtos em promoção vêm do Instagram (bolsas e base em bastão). A porcentagem é de exemplo.
const OFERTAS_EXEMPLO = { p04: 20, p21: 15, p24: 20 };

const LOJA_EXEMPLO = {
  nome: 'Cheguei!', logo: '',
  freteGratis: 14900, pix: 5, parcelas: 3, parcelaMinima: 1000, freteEconomico: 990, freteExpresso: 1690, // condições de exemplo, a dona define no painel
  rua: 'Rua São João, 118', cidade: 'Monte Azul Paulista', uf: 'SP', telefone: '(17) 99187-9730', instagram: '@cheguei.loja',
  horario: 'Horário a confirmar com a loja',
  sobre: 'A loja nasceu em 2020 e ganhou um espaço novo em julho de 2025. Tem maquiagem, skincare, unhas, bolsas e bijuteria para você ver de perto.',
};

// Campanhas de exemplo. A primeira tem prazo de verdade: quando acaba, o preço volta sozinho.
const campanhasExemplo = agora => {
  const fimDoDia = dias => { const d = new Date(agora); d.setDate(d.getDate() + dias); d.setHours(23, 59, 59, 0); return d.getTime(); }, comecoDoDia = dias => { const d = new Date(agora); d.setDate(d.getDate() + dias); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const c = (id, nome, tipo, x) => ({ id, nome, tipo, alvo: 'produtos', cats: [], produtos: [], pct: 0, preco: 0, min: 0, inicio: comecoDoDia(0), fim: null, ativa: true, exemplo: true, ...x });
  return [
    c('k1', 'Semana do Corpo e Cabelo', 'desconto', { alvo: 'cats', cats: ['corpo'], pct: 15, fim: fimDoDia(6) }),
    c('k2', 'Kit Olhar Pronto', 'kit', { produtos: ['p13', 'p16', 'p18'], preco: 3990 }),
    c('k3', 'Leve 3 mimos de R$ 10', 'leve', { produtos: ['p11', 'p13', 'p18'], min: 3, pct: 10 }),
    c('k4', 'Necessaire por R$ 29,90', 'preco', { produtos: ['p22'], preco: 2990, inicio: comecoDoDia(10), fim: fimDoDia(16) }),
  ];
};
const CUPONS_EXEMPLO = [{ codigo: 'CHEGUEI10', pct: 10, ativo: true }];

const CONTAS_DEMO = {
  CLIENTE: { nome: 'Ana Exemplo', email: 'cliente@exemplo.com', senha: 'cliente123' },
  ADMIN: { nome: 'Dona da Loja', email: 'dona@exemplo.com', senha: 'dona123' },
};

async function criarEstadoInicial() {
  const agora = Date.now(), H = 3600000;
  const produtos = PRODUTOS_EXEMPLO.map(([nome, cat, forma, cor, apoio, desc, detalhes, rotulo, vars, marcas, foto = ''], i) => ({
    id: 'p' + String(i + 1).padStart(2, '0'), nome, cat, forma, cor, apoio, foto, desc, detalhes, rotulo,
    vars: vars.map(([n, preco, fisico, tom], j) => ({ id: 'v' + (j + 1), nome: n, preco, fisico, reservado: 0, tom: tom || '' })),
    off: OFERTAS_EXEMPLO['p' + String(i + 1).padStart(2, '0')] || 0, destaque: marcas.includes('D'), novo: marcas.includes('N'), exemplo: !marcas.includes('X'), ativo: true,
  }));
  const end = (cep, rua, numero, bairro, cidade, uf) => ({ cep, rua, numero, complemento: '', bairro, cidade, uf });
  const casaAna = end('14730-000', 'Rua das Acácias', '45', 'Centro', 'Monte Azul Paulista', 'SP');
  const usuarios = [];
  for (const [perfil, c] of Object.entries(CONTAS_DEMO)) {
    const sal = novoId('s');
    usuarios.push({ id: perfil === 'ADMIN' ? 'dona' : 'ana', perfil, nome: c.nome, email: c.email, telefone: perfil === 'ADMIN' ? '' : '(17) 99999-0001', sal, senha: await embaralhar(c.senha, sal), enderecos: perfil === 'ADMIN' ? [] : [{ id: 'e1', ...casaAna }], criado: new Date(agora - 900 * H).toISOString() });
  }
  const gente = (nome, n) => ({ nome: nome + ' Exemplo', email: nome.toLowerCase() + '@exemplo.com', telefone: '(17) 99999-000' + n });
  const FLUXO = ['aguardando', 'pago', 'separando', 'pronto', 'enviado', 'entregue'];
  const pedido = (num, horas, status, uid, contato, endereco, envioId, itens, rastreio = '') => {
    const inicio = agora - horas * H, passo = FLUXO.indexOf(status);
    const opcao = opcoesEntrega(endereco && endereco.cep, 0, LOJA_EXEMPLO).find(o => o.id === envioId);
    const lista = itens.map(([pid, vid, qtd]) => { const p = produtos.find(x => x.id === pid), v = p.vars.find(x => x.id === vid); return itemDoPedido(p, v, qtd, semCampanha(p, v)); });
    const sub = lista.reduce((s, i) => s + i.preco * i.qtd, 0);
    const hist = FLUXO.slice(0, passo + 1).filter(s => !(envioId === 'retirada' && s === 'enviado')).map((s, i) => ({ status: s, em: new Date(inicio + i * horas * H / (passo + 1)).toISOString() }));
    if (!passo) lista.forEach(i => { produtos.find(p => p.id === i.pid).vars.find(v => v.id === i.vid).reservado += i.qtd; });
    return { codigo: 'CHG-' + num, uid, criado: new Date(inicio).toISOString(), status, contato, endereco, itens: lista, sub, promos: [], cupom: '', descCupom: 0, base: sub, exemplo: true, desconto: 0, pix: 0, total: sub + opcao.preco,
      pag: { status: passo ? 'aprovado' : 'pendente', metodo: 'pix', tentativas: 1, em: passo ? hist[1].em : '' },
      envio: { status: ['nenhum', 'nenhum', 'preparando', 'pronto', 'enviado', 'entregue'][passo], opcao, rastreio }, hist };
  };
  const ana = { nome: 'Ana Exemplo', email: 'cliente@exemplo.com', telefone: '(17) 99999-0001' };
  const pedidos = [
    pedido(1006, 2, 'aguardando', 'ana', ana, casaAna, 'economica', [['p01', 'v1', 2], ['p24', 'v1', 1]]),
    pedido(1005, 3, 'pago', '', gente('Camila', 2), end('14700-000', 'Avenida dos Ipês', '310', 'Jardim Exemplo', 'Bebedouro', 'SP'), 'expressa', [['p10', 'v1', 1], ['p08', 'v1', 1]]),
    pedido(1004, 5, 'pago', '', gente('Débora', 3), null, 'retirada', [['p22', 'v2', 1]]),
    pedido(1003, 28, 'separando', '', gente('Elisa', 4), end('15000-000', 'Rua dos Girassóis', '88', 'Vila Exemplo', 'São José do Rio Preto', 'SP'), 'economica', [['p17', 'v1', 1], ['p23', 'v1', 2]]),
    pedido(1002, 74, 'enviado', 'ana', ana, casaAna, 'economica', [['p05', 'v1', 1]], 'EXEMPLO1002BR'),
    pedido(1001, 200, 'entregue', '', gente('Gabriela', 6), end('30000-000', 'Rua das Hortênsias', '230', 'Centro', 'Belo Horizonte', 'MG'), 'expressa', [['p21', 'v2', 1], ['p02', 'v1', 1]], 'EXEMPLO1001BR'),
    pedido(1000, 215, 'entregue', 'ana', ana, null, 'retirada', [['p01', 'v2', 2], ['p11', 'v1', 3]]),
    pedido(999, 232, 'entregue', '', gente('Helena', 7), end('14700-000', 'Rua das Palmeiras', '52', 'Centro', 'Bebedouro', 'SP'), 'economica', [['p03', 'v2', 1], ['p01', 'v1', 1]], 'EXEMPLO0999BR'),
    pedido(998, 256, 'entregue', '', gente('Camila', 2), null, 'retirada', [['p17', 'v2', 2], ['p13', 'v1', 1]]),
    pedido(997, 290, 'entregue', '', gente('Isabela', 8), end('01000-000', 'Rua dos Lírios', '9', 'Vila Exemplo', 'São Paulo', 'SP'), 'economica', [['p11', 'v2', 2], ['p01', 'v1', 1], ['p18', 'v1', 1]], 'EXEMPLO0997BR'),
  ];
  return {
    versao: VERSAO, dia: diaDe(agora), categorias: structuredClone(CATEGORIAS_EXEMPLO), produtos, pedidos, usuarios, loja: { ...LOJA_EXEMPLO },
    campanhas: campanhasExemplo(agora), cupons: structuredClone(CUPONS_EXEMPLO), cupom: '',
    movimentos: [[20, 'loja', 'p14', 'v1', -2, ''], [47, 'entrada', 'p23', 'v1', 10, 'Reposição'], [70, 'perda', 'p17', 'v3', -1, 'Embalagem quebrada'], [95, 'loja', 'p01', 'v1', -1, '']].map(([h, tipo, pid, vid, qtd, nota], i) => { const p = produtos.find(x => x.id === pid); return { id: 'mx' + i, em: new Date(agora - h * H).toISOString(), tipo, pid, vid, qtd, nota, valor: tipo === 'loja' ? semCampanha(p, p.vars.find(v => v.id === vid)) * -qtd : 0, exemplo: true }; }),
    sacola: [], favoritos: { visitante: [], ana: ['p10', 'p21'] }, proximo: 1007,
    // Vendas inventadas dos últimos 13 dias, só para o gráfico não começar vazio.
    vendasExemplo: Object.fromEntries([18940, 27310, 12480, 33890, 41250, 9970, 25600, 21480, 38970, 17960, 45350, 60920, 33440].map((v, i) => [diaDe(agora - (13 - i) * 24 * H), v])),
  };
}
