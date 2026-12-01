# Veda Ata · Site de vendas de vedações hidráulicas

Site estático (HTML, CSS e JavaScript puro, sem build) com catálogo de produtos e lista de orçamento que é enviada pronta pelo WhatsApp.

## O que tem
- Catálogo com busca e filtro por categoria (O-rings, retentores, vedações de haste e pistão, raspadores, anéis guia, gaxetas, kits de reparo)
- Detalhe do produto com medida, observação (ex.: 40 x 50 x 7 mm) e quantidade
- Lista de orçamento salva no navegador, enviada para o WhatsApp da loja em um clique
- Seções Como comprar, A empresa e Contato, botão flutuante de WhatsApp
- Animações seguindo as skills de design de [emilkowalski/skills](https://github.com/emilkowalski/skills): curvas `ease-out` fortes, `scale(0.97)` ao pressionar, nada surgindo de `scale(0)`, drawer com curva estilo iOS, `@starting-style` nas entradas e respeito a `prefers-reduced-motion`

## Como editar
Tudo que muda o conteúdo fica em **`products.js`**:
- `VEDA_CONFIG`: WhatsApp (só dígitos, com 55 + DDD), telefone, e-mail, endereço, horário, redes
- `VEDA_CATEGORIAS`: categorias do filtro
- `VEDA_IMAGENS`: foto padrão de cada categoria
- `VEDA_PRODUTOS`: produtos (nome, categoria, material, descrição, medidas, destaque, imagem)

> As fotos dos itens vêm da vitrine da Agel (agel.com.br), carregadas direto do site deles, e são só de referência. Use-as apenas com autorização da Agel, ou troque por fotos próprias em `assets/` (mude `imagensBase` para `"assets/"`). Se uma foto não carregar, o site mostra uma ilustração no lugar.

> ⚠️ Os dados de contato estão como exemplo (`5500000000000`). Troque pelos dados reais antes de publicar.

> Esta versão é uma prévia (`noindex, nofollow` no `<head>` e aviso no rodapé). Remova os dois ao publicar o site oficial.

## Rodar localmente
```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

## Publicar
É só enviar os arquivos `index.html`, `styles.css`, `app.js` e `products.js` para qualquer hospedagem (pasta `public_html`, GitHub Pages, Netlify, Vercel etc.).
