# TermiAPILabs — Devlog

Página pública de acompanhamento do desenvolvimento da plataforma open-source **TermiAPILabs**.

Este devlog serve para apresentar o andamento técnico da plataforma de forma clara e organizada. Aqui podem ser acompanhadas decisões de arquitetura, evolução do backend e frontend, marcos das fases BETA 1 e BETA 2, melhorias de infraestrutura e novidades voltadas à comunidade.

A página é estática e utiliza HTML5, CSS3 e JavaScript puro. As atualizações são exibidas automaticamente a partir do arquivo `data/posts.js`, permitindo consultar o progresso, filtrar por fase ou categoria e abrir o conteúdo completo de cada publicação.

## Como funciona

- O cabeçalho apresenta a identidade da plataforma e os links para a organização no GitHub.
- O painel permite buscar atualizações e filtrar por fase e categoria.
- Os registros aparecem em ordem cronológica, do mais recente para o mais antigo.
- Cada atualização pode ser expandida para mostrar seus detalhes e links relacionados.
- O visitante pode alternar entre tema claro e escuro.

## Pré-visualização local

O projeto não possui dependências externas obrigatórias. Para visualizar a página localmente, execute:

```bash
python3 -m http.server 8000
```

Em seguida, acesse `http://localhost:8000/`.

## Publicação no GitHub Pages

A página pode ser publicada diretamente na organização TermiAPILabs:

1. Mantenha os arquivos na raiz da branch `main`.
2. No GitHub, abra **Settings > Pages**.
3. Em **Build and deployment**, selecione **Deploy from a branch**.
4. Escolha `main` e a pasta `/ (root)`.
5. Confirme a configuração em **Save**.

O endereço publicado seguirá o formato:

```text
https://termiapilabs.github.io/<nome-do-repositorio>/
```

## Adicionar uma atualização

As publicações são centralizadas em `data/posts.js`:

1. Abra o arquivo `data/posts.js`.
2. Copie o bloco de exemplo indicado no comentário inicial.
3. Cole o bloco no array `DEVLOG_POSTS`.
4. Preencha o identificador, a data no formato `YYYY-MM-DD`, a fase, a categoria, o título, o resumo e os parágrafos.
5. Adicione links relacionados quando necessário.
6. Faça o commit na branch `main`.

## Licença

TermiAPILabs é um projeto open-source distribuído sob licença MIT.

- Organização no GitHub: https://github.com/TermiAPILabs
- Licença MIT: https://opensource.org/license/mit
