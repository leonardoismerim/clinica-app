# Sistema de Atendimento para Clínicas Médicas

Este projeto foi desenvolvido como trabalho acadêmico do curso de Análise e Desenvolvimento de Sistemas.

O objetivo do sistema é informatizar o processo de agendamento de consultas em clínicas médicas, permitindo cadastro de usuários, autenticação segura, integração com APIs externas e gerenciamento de consultas.

## 🚀 Tecnologias Utilizadas

### Backend

- **Node.js + Express** - Servidor web
- **MongoDB + Mongoose** - Banco de dados
- **JWT** - Autenticação segura
- **Bcryptjs** - Hashing de senhas
- **Axios** - Requisições HTTP para APIs externas

### Frontend

- **Vue.js 3** - Framework frontend reativo
- **Vue Router** - Roteamento de páginas
- **Axios** - Cliente HTTP
- **Vite** - Build tool moderno

## 📋 Requisitos

- Node.js 14+
- MongoDB (local ou Atlas)
- NPM ou Yarn

## Variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto baseado no `.env.example`.

Exemplo:

cp .env.example .env

## 🔧 Instalação e Setup

### 1. Clonar o repositório

```bash
git clone <seu-repositorio>
cd clinica-app
```

### 2. Configurar Backend

```bash
cd backend
npm install
```

Criar arquivo `.env` com as variáveis:

```
MONGO_URI=mongodb+srv://seu_usuario:sua_senha@cluster.mongodb.net/clinica?retryWrites=true&w=majority
JWT_SECRET=sua_chave_secreta
PORT=5000
OPENWEATHER_API_KEY=sua_chave_openweathermap
```

Iniciar o servidor:

```bash
npm run dev
```

O servidor estará rodando em `http://localhost:5000`

### 3. Configurar Frontend

```bash
cd frontend
npm install
```

Iniciar o cliente:

```bash
npm run dev
```

O frontend abrirá automaticamente em `http://localhost:3000`

## 📚 Funcionalidades

### Autenticação

- ✅ Registro de usuários com tipo (paciente/secretário)
- ✅ Login com JWT
- ✅ Integração automática de endereço via CEP (ViaCEP)
- ✅ Proteção de rotas privadas

### Agendamentos

- ✅ Criar agendamentos de consultas
- ✅ Verificação de horários disponíveis
- ✅ Alertas de previsão de chuva no dia da consulta
- ✅ Painel para visualizar agendamentos (pacientes veem os seus, secretários veem todos)

### APIs Externas Integradas

- **ViaCEP** - Busca automática de endereço pelo CEP
- **OpenWeatherMap** - Previsão de clima para alertas

## 🏗️ Estrutura do Projeto

```
clinica-app/
├── backend/
│   ├── controllers/        # Lógica de negócio
│   ├── models/            # Entidades MongoDB
│   ├── routes/            # Definição de endpoints
│   ├── middleware/        # Autenticação JWT
│   ├── utils/             # Serviços (CEP, clima)
│   ├── server.js          # Entrada do servidor
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── views/         # Páginas (Login, Register, Dashboard, etc)
│   │   ├── components/    # Componentes reutilizáveis
│   │   ├── router/        # Configuração de rotas
│   │   ├── utils/         # Cliente Axios
│   │   ├── App.vue        # Componente raiz
│   │   └── main.js        # Inicialização Vue
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

## 🔐 Fluxo de Autenticação

1. **Usuário se registra:** nome, email, senha, CEP (opcional)
2. **CEP é validado** e endereço é preenchido automaticamente
3. **Senha é criptografada** com bcryptjs
4. **Usuário faz login** e recebe JWT
5. **Token é armazenado** no localStorage
6. **Rotas privadas**} são protegidas pelo middleware auth

## 📅 Fluxo de Agendamento

1. **Paciente acessa** o formulário de agendamento
2. **Seleciona data/hora** desejada
3. **Backend verifica** disponibilidade
4. **Sistema consulta clima** para a data
5. **Alerta é gerado** se há previsão de chuva
6. **Agendamento é salvo** no banco de dados

## 🌐 Endpoints da API

### Autenticação

- `POST /api/auth/register` - Registrar novo usuário
- `POST /api/auth/login` - Fazer login

### Agendamentos

- `POST /api/appointments` - Criar agendamento (requer auth)
- `GET /api/appointments` - Listar agendamentos (requer auth)

## 🚀 Deploy

### Backend (Heroku/Railway/Render)

```bash
cd backend
git push heroku main
```

### Frontend (Vercel/Netlify)

```bash
cd frontend
npm run build
# Fazer deploy da pasta dist
```

## 📝 Variáveis de Ambiente

### Backend (.env)

```
MONGO_URI=conexão_mongodb
JWT_SECRET=chave_secreta_jwt
PORT=5000
OPENWEATHER_API_KEY=chave_openweathermap
```

### Frontend (.env.local)

```
VITE_API_URL=http://localhost:5000/api
```

## 🌐 Acesso ao Sistema

O sistema está disponível online no seguinte endereço:

https://clinica-app-kohl.vercel.app

## 🐛 Troubleshooting

**Erro de conexão MongoDB:**

- Verificar se a string MONGO_URI está correta
- Autorizar IP no MongoDB Atlas

**CEP não encontrado:**

- Usar formato correto: 12345-678
- API ViaCEP funciona apenas para CEPs brasileiros válidos

**Clima não aparece:**

- Obter chave gratuita em https://openweathermap.org/api
- Adicionar ao .env: OPENWEATHER_API_KEY

## 📄 Licença

MIT

## 👥 Autor

Desenvolvido como sistema de gerenciamento para clínicas médicas.
