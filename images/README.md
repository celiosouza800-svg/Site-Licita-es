# 📸 Guia de Imagens

## 🎯 Como Adicionar Imagens

### Opção 1: Via Interface Gráfica
1. Copie suas imagens para esta pasta `/images/`
2. Organize em subpastas:
   - `images/logo.png` - Logo principal
   - `images/team/` - Fotos da equipe
   - `images/blog/` - Imagens dos posts

### Opção 2: Via Linha de Comando
```bash
# Adicionar logo
cp /caminho/da/sua/logo.png images/logo.png

# Adicionar foto da equipe
cp /caminho/foto-joao.jpg images/team/joao-santos.jpg

# Adicionar imagem de blog
cp /caminho/nova-lei.jpg images/blog/nova-lei-2026.jpg
```

---

## 📏 Tamanhos Recomendados

| Tipo | Tamanho Recomendado | Formato |
|------|-------------------|---------|
| **Logo (cabeçalho)** | 200x60px | PNG com fundo transparente |
| **Logo (rodapé)** | 150x45px | PNG com fundo transparente |
| **Foto de perfil equipe** | 300x300px (quadrado) | JPG |
| **Imagem destaque blog** | 1200x600px | JPG/WebP |
| **Favicon** | 32x32px | ICO ou PNG |

---

## 🎨 Otimização de Imagens

### Online (Recomendado para iniciantes)
1. **TinyPNG** - https://tinypng.com/
   - Upload da imagem
   - Download da versão otimizada
   - Reduz até 70% do tamanho sem perda visível

2. **Squoosh** - https://squoosh.app/
   - Ferramenta do Google
   - Comparação lado a lado
   - Vários formatos (WebP, AVIF)

### Ferramentas Desktop
- **ImageOptim** (Mac)
- **Riot** (Windows)
- **GIMP** (Windows/Mac/Linux - gratuito)

---

## 📁 Estrutura Sugerida

```
images/
├── logo.png                    # Logo principal
├── logo-white.png             # Logo branco para fundo escuro
├── favicon.ico                # Ícone do site
│
├── team/                      # Fotos da equipe
│   ├── joao-santos.jpg
│   ├── maria-damaso.jpg
│   └── carlos-souza.jpg
│
├── blog/                      # Imagens dos posts
│   ├── nova-lei-2026.jpg
│   ├── pregao-eletronico.jpg
│   └── compliance.jpg
│
└── services/                  # Imagens dos serviços
    ├── analise-editais.jpg
    └── consultoria.jpg
```

---

## 🔧 Como Usar no HTML

### Logo no cabeçalho
```html
<img src="images/logo.png" alt="Santos, Damaso & Souza">
```

### Foto da equipe
```html
<img src="images/team/joao-santos.jpg" alt="João Santos">
```

### Imagem de blog
```html
<img src="images/blog/nova-lei-2026.jpg" alt="Nova Lei de Licitações">
```

### Imagem responsiva
```html
<picture>
  <source srcset="images/blog/post.webp" type="image/webp">
  <img src="images/blog/post.jpg" alt="Descrição">
</picture>
```

---

## ✅ Checklist de Qualidade

Antes de adicionar uma imagem, verifique:

- [ ] Tamanho adequado (não muito grande)
- [ ] Formato correto (PNG para logos, JPG para fotos)
- [ ] Nome descritivo (ex: `joao-santos.jpg` em vez de `IMG_1234.jpg`)
- [ ] Otimizada (comprimida)
- [ ] Boa qualidade visual
- [ ] Direitos de uso garantidos

---

## 🎭 Placeholders (enquanto não tiver imagens)

Serviços gratuitos de imagens placeholder:

- **Unsplash** - https://unsplash.com/ (fotos reais, gratuitas)
- **Pexels** - https://www.pexels.com/pt-br/ (fotos gratuitas)
- **Lorem Picsum** - https://picsum.photos/ (placeholder automático)
- **UI Faces** - https://uifaces.co/ (avatares)

Exemplo de uso:
```html
<!-- Imagem placeholder 800x600 -->
<img src="https://picsum.photos/800/600" alt="Placeholder">

<!-- Avatar placeholder -->
<img src="https://i.pravatar.cc/300" alt="Avatar">
```

---

## 🚫 O que EVITAR

❌ Imagens muito grandes (> 2MB)
❌ Formatos inadequados (BMP, TIFF)
❌ Nomes genéricos (image1.jpg, foto.png)
❌ Imagens de baixa qualidade ou pixeladas
❌ Uso de imagens sem licença/autorização

---

## 💡 Dicas Profissionais

1. **Use WebP quando possível**
   - Formato moderno, menor tamanho
   - Suportado por navegadores atuais

2. **Lazy Loading**
   ```html
   <img src="image.jpg" loading="lazy" alt="Descrição">
   ```

3. **Sempre use ALT text**
   - Melhora acessibilidade
   - Ajuda no SEO
   - Aparece se imagem não carregar

4. **Favicon**
   - Crie em https://favicon.io/
   - Adicione no HTML:
   ```html
   <link rel="icon" href="images/favicon.ico">
   ```

---

## 📞 Precisa de Ajuda?

Se tiver dúvidas sobre como adicionar ou otimizar imagens, é só perguntar! 🚀
