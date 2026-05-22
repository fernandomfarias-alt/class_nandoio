# 🚀 Quick Start Guide

## ⚡ Comece em 30 segundos

### 1. Abra o Projeto
```bash
# Acesse a pasta do projeto
cd "classroom do nandin"

# Abra em seu servidor local (escolha um):
python -m http.server 8000
# OU
npx http-server
```

### 2. Faça Login
Abra o navegador em `http://localhost:8000`

**Professor:**
- Email: `joao@email.com`
- Senha: `password123`

**Aluno:**
- Email: `maria@email.com`
- Senha: `password123`

---

## 📁 Arquivos Principais

| Arquivo | Função |
|---------|--------|
| `index.html` | Página inicial |
| `login.html` | Fazer login |
| `register.html` | Criar conta |
| `dashboard.html` | Painel principal |
| `classroom.html` | Sala de aula |
| `assignments.html` | Atividades |
| `calendar.html` | Calendário |
| `profile.html` | Perfil |
| `settings.html` | Configurações |

---

## 🎯 Funcionalidades

### Professor
- ✅ Criar salas de aula
- ✅ Postar anúncios
- ✅ Criar atividades
- ✅ Avaliar trabalhos

### Aluno
- ✅ Entrar em salas com código
- ✅ Comentar em posts
- ✅ Enviar atividades
- ✅ Ver notas

---

## 🌙 Modo Escuro

Clique no botão 🌙 no header para alternar temas.

---

## 📱 Responsivo

Funciona perfeito em:
- 🖥️ Desktop
- 📱 Tablet
- 📵 Mobile

---

## 🔄 Estrutura de Dados

Tudo em `localStorage`:

```
users         → Contas de usuários
classrooms    → Salas criadas
assignments   → Atividades
posts         → Anúncios e comentários
notifications → Notificações
```

---

## ✨ Dicas

1. **Criar sala**: Dashboard → "Criar Sala"
2. **Entrar em sala**: Use o código de convite
3. **Postar**: Tab "Stream" → botão "Postar"
4. **Avaliar**: Vá em "Atividades" e avalie

---

## 🐛 Debug

Abra o console (F12) para ver erros:
```javascript
// Ver dados armazenados
JSON.parse(localStorage.users)

// Limpar tudo (cuidado!)
localStorage.clear()
```

---

## 📞 Precisa de Ajuda?

1. Verifique o [README.md](README.md) para documentação completa
2. Veja [DEPLOYMENT.md](DEPLOYMENT.md) para fazer deploy
3. Use F12 para debug no navegador

---

**Aproveite! 🎉**
