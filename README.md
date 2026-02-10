# Achadinhos da Thatah

Plataforma de curadoria de produtos com os melhores achados e descontos da Amazon e Shein, com blog integrado e coleções temáticas.

## Funcionalidades

- **Achados por Loja** — Produtos da Amazon (Brasil, Europa, EUA) e Shein com filtros por categoria e região
- **Achadinhos do Dia** — Ofertas por tempo limitado
- **Presentes Criativos** — Sugestões de presentes para todas as ocasiões
- **Virais da Internet** — Produtos que estão bombando nas redes sociais
- **Cantinho da Tha** — Blog com dicas de moda, beleza, casa e economia
- **Página de Produto** — Detalhamento com galeria de imagens, avaliações e link de compra

## Tech Stack

| Camada | Tecnologias |
|--------|------------|
| Frontend | React 18, TypeScript, Vite |
| UI | Tailwind CSS, shadcn/ui (Radix UI), Framer Motion |
| CMS | Contentful (Headless CMS) |
| Data | React Query, Contentful Delivery API |
| SEO | React Helmet Async |
| Validação | React Hook Form, Zod |

## Como Rodar

### Pré-requisitos

- Node.js 18+
- npm ou yarn
- Conta no [Contentful](https://www.contentful.com/) com os content types configurados

### Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/achadinhos-da-tha-finds.git
cd achadinhos-da-tha-finds

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env
# Edite o .env com suas credenciais do Contentful

# Rode o servidor de desenvolvimento
npm run dev
```

### Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto com base no `.env.example`:

| Variável | Descrição |
|----------|-----------|
| `VITE_CONTENTFUL_SPACE_ID` | ID do seu espaço no Contentful |
| `VITE_CONTENTFUL_ACCESS_TOKEN` | Token de acesso da Delivery API |

Para scripts de seed/migração, adicione também:

| Variável | Descrição |
|----------|-----------|
| `CONTENTFUL_MANAGEMENT_TOKEN` | Token da Management API (usado apenas em scripts locais) |

### Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Build de produção |
| `npm run preview` | Preview do build |
| `npm run lint` | Verificação de lint |
| `npm run test` | Executa os testes |

## Estrutura do Projeto

```
src/
├── components/     # Componentes reutilizáveis (Header, Footer, ProductCard, etc.)
│   └── ui/         # Componentes shadcn/ui
├── data/           # Tipos, interfaces e dados estáticos de fallback
├── hooks/          # Custom hooks (useProducts, useBlogPosts)
├── lib/            # Configurações (Contentful client, utils)
├── pages/          # Páginas da aplicação
└── types/          # Definições de tipos do Contentful
```

## Content Types no Contentful

### Product

| Campo | Tipo | Descrição |
|-------|------|-----------|
| title | Text | Nome do produto |
| description | Text | Descrição |
| price | Number | Preço original |
| promoPrice | Number | Preço promocional |
| affiliateLink | Text | Link de afiliado |
| image | Asset | Imagem principal |
| images | Array\<Asset\> | Galeria de imagens |
| categoryTag | Text | Categoria (hot, moda, cuidados, casa, eletronicos, pets) |
| store | Text | Loja (amazon, shein) |
| region | Text | Região (brasil, espanha, eua, europa) |
| rating | Number | Avaliação (1-5) |
| reviewCount | Number | Quantidade de avaliações |
| tags | List\<Symbol\> | Tags de coleção (achadinho-do-dia, presente-criativo, viral) |

### BlogPost

| Campo | Tipo | Descrição |
|-------|------|-----------|
| title | Text | Título do post |
| slug | Text | Identificador URL |
| content | Rich Text | Conteúdo formatado |
| image | Asset | Imagem de capa |
| date | Date | Data de publicação |
| categoryTag | Text | Categoria do post |
| readingTime | Text | Tempo de leitura |

## Licença

Este projeto é privado e de uso pessoal.
