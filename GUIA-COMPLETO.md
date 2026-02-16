# 📖 Guia Completo - Site de Licitações

## 🎯 Visão Geral

Seu site está organizado assim:
```
Site-Licita-es/
├── index.html              # Página principal (site de licitações)
├── financas/               # Aplicativo de finanças
│   ├── index.html
│   ├── app.js
│   └── README.md
├── blog/                   # Posts do blog (criar)
├── images/                 # Imagens e logos (criar)
└── pages/                  # Páginas extras (criar)
```

---

## 1️⃣ COMO ADICIONAR IMAGENS E LOGOS

### Passo 1: Criar pasta de imagens
```bash
mkdir images
```

### Passo 2: Adicionar suas imagens
Coloque seus arquivos na pasta `images/`:
- `images/logo.png` ou `images/LOGO_SEM_FUNDO.png`
- `images/foto-perfil.png` ou `images/FOTO_PERFIL.png`
- `images/team/` (fotos da equipe)
- `images/blog/` (imagens dos posts)

### Passo 3: Atualizar referências no HTML
No `index.html`, procure por:
```html
<img src="LOGO_SEM_FUNDO.png" alt="Santos, Damaso & Souza">
```

Substitua por:
```html
<img src="images/LOGO_SEM_FUNDO.png" alt="Santos, Damaso & Souza">
```

**Formatos aceitos:**
- PNG (recomendado para logos com fundo transparente)
- JPG (para fotos)
- SVG (para ícones vetoriais)
- WebP (mais leve, navegadores modernos)

---

## 2️⃣ COMO CRIAR MAIS PÁGINAS

### Exemplo: Criar página "Sobre"

**Arquivo: `pages/sobre.html`**
```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sobre Nós - Santos, Damaso & Souza</title>
    <!-- Copie o CSS do index.html ou crie um arquivo CSS separado -->
    <link rel="stylesheet" href="../css/style.css">
</head>
<body>
    <!-- Copie a navegação do index.html -->
    <nav>
        <a href="../index.html">Início</a>
        <a href="sobre.html">Sobre</a>
        <a href="servicos.html">Serviços</a>
        <a href="contato.html">Contato</a>
    </nav>

    <main>
        <h1>Sobre a Santos, Damaso & Souza</h1>
        <p>Conteúdo da página...</p>
    </main>

    <!-- Copie o footer do index.html -->
</body>
</html>
```

### Links entre páginas
No `index.html`, atualize os links:
```html
<a href="pages/sobre.html">Sobre</a>
<a href="pages/servicos.html">Serviços</a>
<a href="pages/contato.html">Contato</a>
```

---

## 3️⃣ COMO PUBLICAR NO BLOG

### Opção A: Blog Estático (Simples)

Crie arquivos HTML para cada post:

**Arquivo: `blog/post-01-nova-lei-licitacoes.html`**
```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <title>Nova Lei de Licitações - Blog SDS</title>
    <link rel="stylesheet" href="../css/style.css">
</head>
<body>
    <article>
        <header>
            <h1>Nova Lei de Licitações: o que mudou em 2026</h1>
            <p class="meta">Publicado em 10 de Fevereiro de 2026 • 12 min de leitura</p>
        </header>

        <img src="../images/blog/nova-lei.jpg" alt="Nova Lei">

        <section>
            <p>Conteúdo do artigo...</p>
            <h2>Principais mudanças</h2>
            <p>Mais conteúdo...</p>
        </section>
    </article>
</body>
</html>
```

**Atualizar index.html:**
```html
<a href="blog/post-01-nova-lei-licitacoes.html" class="read-more-link">
    Ler artigo completo →
</a>
```

### Opção B: Blog Dinâmico com JavaScript

Crie um arquivo JSON com os posts:

**Arquivo: `blog/posts.json`**
```json
{
  "posts": [
    {
      "id": 1,
      "title": "Nova Lei de Licitações 2026",
      "category": "nova-lei",
      "date": "2026-02-10",
      "readTime": "12 min",
      "excerpt": "Com a consolidação da Lei 14.133/2021...",
      "content": "Conteúdo completo do post aqui...",
      "image": "images/blog/nova-lei.jpg"
    }
  ]
}
```

**Arquivo: `blog/index.html`** (página de posts)
```html
<div id="blogPosts"></div>

<script>
fetch('posts.json')
  .then(response => response.json())
  .then(data => {
    const container = document.getElementById('blogPosts');
    data.posts.forEach(post => {
      container.innerHTML += `
        <article>
          <h2>${post.title}</h2>
          <p>${post.excerpt}</p>
          <a href="post.html?id=${post.id}">Ler mais</a>
        </article>
      `;
    });
  });
</script>
```

### Opção C: Usar um CMS (Recomendado para muitos posts)

Integrações gratuitas:
- **WordPress** (mais popular)
- **Ghost** (focado em blogs)
- **Strapi** (headless CMS)
- **Contentful** (gratuito até 25k visualizações/mês)

---

## 4️⃣ COMO EDITAR O SITE

### Ferramentas necessárias:

1. **Editor de código** (escolha um):
   - VS Code (recomendado) - https://code.visualstudio.com/
   - Sublime Text
   - Notepad++
   - Atom

2. **Navegador** para visualizar:
   - Chrome, Firefox, Edge, Safari

### Processo de edição:

#### 1. Editar localmente
```bash
# Abra o arquivo no editor de código
code index.html

# Faça suas alterações
# Salve o arquivo (Ctrl+S ou Cmd+S)
```

#### 2. Visualizar mudanças
- Abra `index.html` no navegador
- Pressione F5 para atualizar quando fizer mudanças

#### 3. Publicar mudanças
```bash
git add .
git commit -m "Descrição das alterações"
git push origin claude/personal-finance-app-JzN6u
```

### Atalhos úteis no VS Code:
- `Ctrl + /` - Comentar/descomentar
- `Alt + ↑/↓` - Mover linha
- `Ctrl + D` - Selecionar próxima ocorrência
- `Ctrl + F` - Buscar
- `Ctrl + H` - Buscar e substituir

---

## 5️⃣ HOSPEDAGEM

### Opção 1: GitHub Pages (GRÁTIS - Já configurado!)

**Vantagens:**
- ✅ Totalmente gratuito
- ✅ SSL (HTTPS) automático
- ✅ Deploy automático quando faz push
- ✅ 100GB de banda/mês
- ✅ Domínio: `seuusuario.github.io/repositorio`

**Como usar:**
1. Configure no GitHub: Settings → Pages
2. Escolha branch: `claude/personal-finance-app-JzN6u`
3. Salve
4. Acesse: `https://celiosouza800-svg.github.io/Site-Licita-es/`

**Domínio personalizado (opcional):**
- Compre domínio (ex: `sdslicitacoes.com.br`)
- Configure DNS apontando para GitHub
- Adicione em Settings → Pages → Custom domain

---

### Opção 2: Netlify (GRÁTIS)

**Vantagens:**
- ✅ Deploy automático
- ✅ Formulários de contato grátis
- ✅ SSL automático
- ✅ 100GB banda/mês
- ✅ Deploy preview para cada commit

**Como usar:**
1. Acesse https://netlify.com
2. Conecte seu repositório GitHub
3. Deploy automático!

---

### Opção 3: Vercel (GRÁTIS)

**Vantagens:**
- ✅ Deploy instantâneo
- ✅ Performance otimizada
- ✅ SSL automático
- ✅ Analytics gratuito
- ✅ 100GB banda/mês

**Como usar:**
1. Acesse https://vercel.com
2. Importe do GitHub
3. Deploy!

---

### Opção 4: Hospedagem Paga Brasileira

**Para sites profissionais com domínio .com.br:**

| Provedor | Preço/mês | Características |
|----------|-----------|-----------------|
| **HostGator Brasil** | ~R$ 15 | SSL grátis, cPanel |
| **Locaweb** | ~R$ 20 | Suporte BR, SSL |
| **UOL Host** | ~R$ 18 | Tradicional |
| **Hostinger** | ~R$ 10 | Mais barato |

**O que fazer:**
1. Contratar plano
2. Fazer upload via FTP/cPanel
3. Configurar domínio

---

## 6️⃣ ESTRUTURA RECOMENDADA

```
Site-Licita-es/
├── index.html              # Página inicial
│
├── css/
│   ├── style.css          # Estilos principais
│   └── blog.css           # Estilos do blog
│
├── js/
│   ├── main.js            # Scripts principais
│   └── blog.js            # Scripts do blog
│
├── images/
│   ├── logo.png
│   ├── favicon.ico
│   ├── team/              # Fotos da equipe
│   └── blog/              # Imagens dos posts
│
├── pages/
│   ├── sobre.html
│   ├── servicos.html
│   └── contato.html
│
├── blog/
│   ├── index.html         # Lista de posts
│   ├── post.html          # Template de post
│   └── posts.json         # Dados dos posts
│
└── financas/              # App de finanças
    ├── index.html
    └── app.js
```

---

## 7️⃣ CHECKLIST DE PUBLICAÇÃO

Antes de publicar:

- [ ] Todas as imagens estão otimizadas? (use https://tinypng.com)
- [ ] Todos os links funcionam?
- [ ] Site responsivo em mobile?
- [ ] Textos revisados?
- [ ] Informações de contato corretas?
- [ ] SSL configurado (HTTPS)?
- [ ] Favicon adicionado?
- [ ] Meta tags para SEO?
- [ ] Google Analytics configurado?

---

## 8️⃣ DICAS IMPORTANTES

### SEO (Otimização para Google)
```html
<head>
    <meta name="description" content="Assessoria em licitações públicas">
    <meta name="keywords" content="licitações, pregão, editais">
    <meta property="og:title" content="Santos, Damaso & Souza">
    <meta property="og:image" content="images/logo.png">
</head>
```

### Performance
- Use imagens otimizadas (WebP quando possível)
- Minifique CSS/JS em produção
- Use CDN para bibliotecas (Chart.js já usa CDN)

### Backup
- Faça backup regular do código
- Git já faz isso automaticamente!

---

## 9️⃣ PRÓXIMOS PASSOS

1. **Adicionar imagens:**
   ```bash
   mkdir images
   # Copie suas imagens para a pasta
   git add images/
   git commit -m "Adicionar imagens e logos"
   git push
   ```

2. **Criar primeira página do blog:**
   ```bash
   mkdir blog
   # Crie blog/post-01.html
   git add blog/
   git commit -m "Adicionar primeiro post do blog"
   git push
   ```

3. **Configurar domínio próprio:**
   - Comprar domínio
   - Configurar DNS
   - Adicionar no GitHub Pages

---

## 🆘 PRECISA DE AJUDA?

- **Dúvidas sobre HTML/CSS:** https://developer.mozilla.org/pt-BR/
- **Tutoriais:** https://www.w3schools.com/
- **Comunidade:** https://stackoverflow.com/

---

## 📞 SUPORTE

Se precisar de ajuda com qualquer parte deste guia, é só me chamar! 🚀
