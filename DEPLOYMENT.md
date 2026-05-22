# 🚀 Guia de Deploy - Classroom do nandin

Este é um guia completo para fazer deploy da plataforma em diferentes serviços de hospedagem.

## 📋 Pré-requisitos

- Conta em um serviço de hospedagem (GitHub, Netlify, Vercel, etc)
- Git instalado
- Repositório GitHub criado

## 🌐 GitHub Pages (Gratuito)

### Passo 1: Criar Repositório

```bash
# Clone o repositório ou crie um novo
git clone https://github.com/seu-usuario/classroom-do-nandin.git
cd classroom-do-nandin

# Ou inicie um novo
git init
```

### Passo 2: Configurar Git

```bash
git add .
git commit -m "Initial commit - Classroom do nandin"
git branch -M main
git remote add origin https://github.com/seu-usuario/classroom-do-nandin.git
git push -u origin main
```

### Passo 3: Ativar GitHub Pages

1. Vá para `Settings` do repositório
2. Procure por `Pages` na barra lateral esquerda
3. Em "Build and deployment"
   - Source: `Deploy from a branch`
   - Branch: `main` / `root`
4. Clique em "Save"

### Passo 4: Acessar

Seu site estará disponível em:
```
https://seu-usuario.github.io/classroom-do-nandin
```

---

## 🎨 Netlify

### Passo 1: Conectar Repositório

1. Vá para [netlify.com](https://www.netlify.com)
2. Clique em "Add new site"
3. Selecione "Import an existing project"
4. Escolha "GitHub"
5. Selecione seu repositório `classroom-do-nandin`

### Passo 2: Configurar Build

1. Branch: `main`
2. Build command: deixe vazio (é site estático)
3. Publish directory: `.` (raiz do projeto)
4. Clique em "Deploy site"

### Passo 3: Acessar

Netlify atribuirá um URL como:
```
https://seu-app.netlify.app
```

### Personalizar Domínio (Opcional)

1. Em "Site settings"
2. Clique em "Change site name"
3. Escolha um nome personalizado

---

## ▲ Vercel

### Passo 1: Fazer Login

1. Vá para [vercel.com](https://vercel.com)
2. Clique em "Continue with GitHub"
3. Autorize o acesso

### Passo 2: Importar Projeto

1. Clique em "New Project"
2. Selecione seu repositório `classroom-do-nandin`
3. Clique em "Import"

### Passo 3: Configurar

- Framework: `Other` (ou deixar vazio)
- Root Directory: `.`
- Build Command: deixar vazio
- Output Directory: deixar vazio

Clique em "Deploy"

### Passo 4: Acessar

Vercel atribuirá um URL como:
```
https://classroom-do-nandin.vercel.app
```

---

## 📦 Hospedagem Manual (FTP)

### Passo 1: Preparar Arquivos

O projeto está pronto! Não precisa de build.

### Passo 2: Fazer Upload

Usando um cliente FTP:
1. Conecte ao seu servidor
2. Upload de todos os arquivos para a pasta `public_html`
3. Certifique-se de que `index.html` está na raiz

### Passo 3: Acessar

Acesse seu domínio normalmente:
```
https://seu-dominio.com
```

---

## ☁️ Cloudflare Pages

### Passo 1: Conectar

1. Vá para [pages.cloudflare.com](https://pages.cloudflare.com)
2. Clique em "Create a project"
3. Selecione "Connect to Git"
4. Autorize e selecione o repositório

### Passo 2: Configurar Build

1. Project name: `classroom-do-nandin`
2. Production branch: `main`
3. Build command: deixar vazio
4. Build output directory: `.`

Clique em "Save and Deploy"

---

## 🔄 Atualizar Deploy (Todos os Serviços)

Após fazer mudanças:

```bash
# 1. Fazer commit
git add .
git commit -m "Descrição das mudanças"

# 2. Push para o repositório
git push origin main
```

O deploy será atualizado automaticamente!

---

## 🔍 Teste Local Antes de Deploy

### Usando Python

```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

Acesse: `http://localhost:8000`

### Usando Node.js

```bash
npm install -g http-server
http-server
```

---

## 🚨 Solução de Problemas

### Dados Não Aparecem Após Deploy

**Problema**: Dados de demonstração não carregam
**Solução**: 
1. Verifique se `data/sample-data.json` foi enviado
2. Verifique o console (F12) para erros
3. Limpe o cache do navegador

### Modo Escuro Não Funciona

**Problema**: Tema não alterna
**Solução**:
1. Verifique se localStorage está ativado
2. Teste em outro navegador

### Login Não Funciona

**Problema**: Não consegue fazer login
**Solução**:
1. Verifique se está usando `email: joao@email.com` e `password: password123`
2. Limpe sessionStorage: `sessionStorage.clear()`
3. Recarregue a página

---

## 📊 Monitoramento

### Analytics com Vercel
- Dashboard automático com visitantes
- Tempo de resposta
- Erros em tempo real

### Analytics com Netlify
- Dashboard integrado
- Deploy logs
- Notificações de erro

### Google Analytics (Opcional)

Adicione ao `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXXXXX');
</script>
```

---

## 🔐 Segurança (Importante!)

### Para Produção:

1. **HTTPS obrigatório**
   - Todos os serviços usam HTTPS por padrão ✅

2. **Não armazene senhas em texto plano** (Implementar no servidor!)
   - Use bcrypt ou similar
   - Nunca confie em dados do cliente

3. **Valide dados no servidor**
   - Mesmo sendo frontend, os dados devem ser validados

4. **Variáveis de ambiente**
   - Use `.env` para configurações sensíveis

---

## 📈 Performance

### Otimizações Implementadas

- ✅ CSS minificado manualmente
- ✅ JavaScript modular
- ✅ Uso eficiente de localStorage
- ✅ Lazy loading de dados
- ✅ Sem dependências externas

### Sugestões Adicionais

```bash
# Minificar CSS (opcional)
npm install -g csso-cli
csso css/*.css -o css/bundle.min.css

# Minificar JS (opcional)
npm install -g terser
terser js/*.js -o js/bundle.min.js
```

---

## 📞 Suporte

Se encontrar problemas:

1. Verifique o console do navegador (F12)
2. Procure por mensagens de erro
3. Teste em outro navegador
4. Limpe o cache: `Ctrl+Shift+Del`

---

**Deploy realizado com sucesso! 🎉**
