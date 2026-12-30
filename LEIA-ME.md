# Cheguei! - protótipo 4

Loja com o visual Pop do protótipo 1, navegação de aplicativo no celular e o painel da dona completo.

Abra o `index.html` com dois cliques. Não precisa instalar nem compilar nada.

**GitHub Pages:** envie todos os arquivos desta pasta para o repositório. Depois vá em Settings > Pages, escolha "Deploy from a branch", branch `main`, pasta `/ (root)` e salve.

**Contas de teste**
- Cliente: cliente@exemplo.com / cliente123
- Dona: dona@exemplo.com / dona123. A entrada fica em Perfil, no rodapé e no endereço `index.html#/admin`.

**Para testar**
- Cupom: `CHEGUEI10`. Pedido já enviado: `CHG-1002`.
- Abra a loja em uma aba e o painel em outra: o que a dona salva aparece na loja na hora.
- "Reiniciar demonstração", no rodapé, volta tudo ao começo.

**Como as promoções funcionam**
- Se um produto tem desconto próprio e campanha, vale o menor preço. Os dois não se somam.
- Depois entram "compre mais", kit, cupom e, por último, o desconto do Pix.
- O cronômetro só aparece em campanha com data de fim. Quando ela acaba, o preço volta sozinho.
- Pedido já feito não muda de preço.

**Catálogo:** a maior parte dos produtos veio do Instagram @cheguei.loja. A origem de cada foto está em `CREDITOS.md`. Só o kit (R$ 45), os anéis (R$ 15) e a promoção de R$ 10 têm preço visto lá. Os outros preços, as campanhas, o cupom, o frete, o estoque, as vendas e os clientes são exemplos. A dona corrige tudo no painel.

**Trocar o logotipo:** no painel, em Dados da loja.

Os dados ficam só no navegador de quem usa. Pagamento, frete e pedidos são simulados.

**Onde fica cada coisa**
- `js/dados.js`: dados de exemplo. `js/regras.js`: preços, campanhas, estoque e pedidos.
- `js/loja.js` e `js/conta.js`: telas da loja. `js/admin.js`: painel. `js/app.js`: navegação e cliques.
- `css/style.css`: visual Pop. `css/app.css`: navegação de aplicativo. `css/painel.css`: painel.
