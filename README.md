# Emanuel Blog Pessoal

Este é o repositório do meu **blog pessoal**, onde compartilho textos, poemas e reflexões sobre diversos temas da vida e do cotidiano.

## ✨ Sobre o projeto

O blog foi desenvolvido em **React** com **Vite** e utiliza o **Supabase** como backend para armazenar:

- Comentários dos leitores
- Contagem de visualizações de cada post
- Likes/favoritos em comentários

O objetivo é manter um espaço simples, rápido e moderno para compartilhar conteúdo pessoal e interagir com leitores.

---

## 🛠 Tecnologias utilizadas

- [React](https://reactjs.org/) – Biblioteca de front-end
- [Vite](https://vitejs.dev/) – Build tool rápida
- [Supabase](https://supabase.com/) – Banco de dados e backend
- [Tailwind CSS](https://tailwindcss.com/)
- JavaScript/TypeScript

---

## 🚀 Rodando localmente

1. Clone o repositório:

```bash
git clone https://github.com/emTeixeira/emanuel-blog.git
cd emanuel-blog
```
2. Instale as dependências:

```bash
npm install
```
3. Crie um arquivo .env.local na raiz com suas credenciais do Supabase:

```bash
VITE_SUPABASE_URL=https://SEU_PROJETO.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=SUA_ANON_KEY
```

4. Rode o projeto:

```bash
npm run dev
```

## 📄 Estrutura do blog

posts – Armazena todos os artigos

comments – Comentários dos leitores

post_views – Contador de visualizações

supabase/migrations – SQL para criar tabelas e funções

## 📝 Contribuindo

Este é um projeto pessoal, mas você pode abrir issues ou sugestões caso queira ajudar com melhorias.

