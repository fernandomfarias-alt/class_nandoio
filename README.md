# Classroom do nandin

Uma plataforma de aprendizado educacional moderna, construída com HTML5, CSS3 e JavaScript Vanilla. Funciona completamente no navegador sem necessidade de backend.

## ✨ Características

- ✅ **100% Frontend** - Sem servidor necessário
- ✅ **Dados Locais** - Tudo salvo em localStorage
- ✅ **Responsivo** - Funciona em desktop, tablet e mobile
- ✅ **Modo Escuro** - Alternar entre temas claro e escuro
- ✅ **Salas de Aula** - Professores criam, alunos entram com código
- ✅ **Atividades** - Criar, enviar e avaliar trabalhos
- ✅ **Notas** - Sistema de avaliação com feedback
- ✅ **Comentários** - Interação em posts e anúncios
- ✅ **Notificações** - Alertas de eventos importantes
- ✅ **Calendário** - Visualizar prazos e eventos
- ✅ **Perfil** - Editar informações pessoais

## 🚀 Como Usar

### 1. Abrir a Plataforma

Abra o arquivo `index.html` no navegador:
```bash
# Usando live server ou similar
python -m http.server 8000
# Acesse: http://localhost:8000
```

### 2. Fazer Login

Use as credenciais de demonstração:

**Professor:**
- Email: `joao@email.com`
- Senha: `password123`

**Aluno:**
- Email: `maria@email.com`
- Senha: `password123`

### 3. Criar Conta

Clique em "Registrar" para criar uma nova conta como professor ou aluno.

## 📁 Estrutura do Projeto

```
classroom-do-nandin/
├── index.html                    # Página inicial
├── login.html                    # Login
├── register.html                 # Registro
├── dashboard.html                # Dashboard principal
├── classroom.html                # Sala de aula
├── assignments.html              # Atividades detalhadas
├── profile.html                  # Perfil do usuário
├── settings.html                 # Configurações
├── calendar.html                 # Calendário
│
├── css/
│   ├── style.css                 # Estilos globais
│   ├── dashboard.css             # Estilos do dashboard
│   ├── classroom.css             # Estilos das páginas
│   └── responsive.css            # Media queries
│
├── js/
│   ├── app.js                    # Lógica principal
│   ├── auth.js                   # Autenticação
│   ├── storage.js                # Gerenciamento de dados
│   ├── notifications.js          # Sistema de notificações
│   ├── darkmode.js               # Modo escuro
│   ├── dashboard.js              # Dashboard
│   ├── classroom.js              # Sala de aula
│   └── assignments.js            # Atividades
│
├── data/
│   └── sample-data.json          # Dados de demonstração
│
└── README.md                     # Este arquivo
```

## 🎯 Funcionalidades Principais

### Para Professores

1. **Criar Salas de Aula**
   - Nome, disciplina, descrição e banner
   - Gerar código de convite
   - Gerenciar membros

2. **Postar Anúncios**
   - Texto, comentários e reações com emoji
   - Fixar anúncios importantes
   - Editar e deletar posts

3. **Criar Atividades**
   - Título, instruções, data de entrega e pontos
   - Ver submissões dos alunos
   - Avaliar com nota e feedback

4. **Acompanhamento**
   - Ver notas e progresso dos alunos
   - Comentar em trabalhos enviados

### Para Alunos

1. **Entrar em Salas**
   - Usar código de convite
   - Visualizar salas cadastradas

2. **Ver Anúncios**
   - Comentar em posts
   - Reagir com emoji
   - Receber notificações

3. **Enviar Atividades**
   - Enviar trabalhos antes do prazo
   - Editar envios não avaliados
   - Ver feedback do professor

4. **Acompanhamento**
   - Ver notas e feedback
   - Visualizar histórico de notas

## 🔐 Autenticação

O sistema usa localStorage para armazenar:
- Dados de usuários (email e senha)
- Sessões (sessionStorage)
- Preferências (localStorage)

**Nota:** Em um projeto real, use hash de senha e autenticação segura no servidor!

## 💾 Armazenamento de Dados

Todos os dados são armazenados em localStorage:

```javascript
localStorage.users          // Usuários registrados
localStorage.classrooms     // Salas de aula
localStorage.assignments    // Atividades
localStorage.posts          // Anúncios e comentários
localStorage.notifications  // Notificações
localStorage.settings       // Configurações do usuário
```

## 🌙 Modo Escuro

O modo escuro pode ser alternado:
1. Clicando no botão 🌙 no header
2. Será salvo em localStorage automaticamente
3. Carrega automaticamente na próxima visita

## 📱 Responsividade

A plataforma é totalmente responsiva:

- **Desktop**: Layout completo com sidebar
- **Tablet**: Layout adaptado com menu responsivo
- **Mobile**: Interface otimizada para toque

## 🎨 Tema de Cores

```css
Primária: Azul (#2563eb)
Sucesso: Verde (#10b981)
Perigo: Vermelho (#ef4444)
Aviso: Amarelo (#f59e0b)
```

## 📊 Exemplo de Uso

### Criar uma Sala como Professor

1. Login com conta de professor
2. Dashboard → "Criar Sala"
3. Preencher informações
4. Copiar código de convite
5. Compartilhar com alunos

### Entrar em Sala como Aluno

1. Login com conta de aluno
2. Dashboard → "Entrar em Sala"
3. Digitar código de convite
4. Entrar na sala

### Criar e Avaliar Atividade

1. Entrar em uma sala (como professor)
2. Tab "Atividades" → "Criar Atividade"
3. Preencher detalhes
4. Alunos enviam trabalhos
5. Professor avalia com nota e feedback

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Semântica e acessibilidade
- **CSS3**: Grid, Flexbox, animações
- **JavaScript**: Vanilla (sem frameworks)
- **localStorage/sessionStorage**: Persistência de dados

## 📋 Checklist de Funcionalidades

- [x] Sistema de autenticação
- [x] Criação de salas de aula
- [x] Convites com código
- [x] Anúncios e stream
- [x] Comentários em posts
- [x] Reações com emoji
- [x] Criação de atividades
- [x] Submissão de trabalhos
- [x] Sistema de notas
- [x] Feedback do professor
- [x] Notificações
- [x] Modo escuro
- [x] Calendário
- [x] Perfil de usuário
- [x] Configurações
- [x] Responsividade
- [x] Acessibilidade básica

## 🚀 Deploy

Você pode fazer deploy em:

- **GitHub Pages**: Enviar para repositório gh-pages
- **Netlify**: Conectar repositório
- **Vercel**: Conectar repositório
- **Qualquer hospedagem estática**: FTP, etc

### Passos para GitHub Pages

```bash
# 1. Criar repositório
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/seu-usuario/classroom-do-nandin.git
git push -u origin main

# 2. Habilitar Pages
# Settings → Pages → Branch: main
```

## 🐛 Limitações & Notas

- Dados são perdidos se localStorage for limpo
- Sem suporte a upload real de arquivos (simula nomes de arquivos)
- Sem criptografia de dados (use HTTPS em produção)
- Máximo de dados limitado pelo localStorage (~5MB)

## 🔄 Dados de Demonstração

A plataforma carrega automaticamente dados de demonstração:
- 3 usuários (1 professor, 2 alunos)
- 2 salas de aula
- 2 atividades
- Alguns posts e comentários

Os dados são salvos localmente para uso futuro.

## 📞 Suporte

Para problemas ou sugestões:
1. Verifique a sessão da aba do navegador
2. Limpe o cache se houver problemas
3. Use a console do navegador (F12) para debug

## 📝 Licença

Este projeto é de código aberto e livre para uso educacional.

---

**Construído com ❤️ usando apenas HTML, CSS e JavaScript**
