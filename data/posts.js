/*
  COMO ADICIONAR UMA NOVA POSTAGEM
  1. Copie o bloco abaixo.
  2. Cole uma vírgula antes do novo objeto e substitua os valores.
  3. Data no formato YYYY-MM-DD. Use content como array de parágrafos.

  {
    id: "slug-da-postagem",
    date: "2026-11-30",
    phase: "BETA 1",
    category: "Backend",
    title: "Título da atualização",
    summary: "Resumo curto que aparece no card.",
    content: [
      "Primeiro parágrafo completo.",
      "Segundo parágrafo completo."
    ],
    links: [{ label: "Repositório", url: "https://github.com/TermiAPILabs" }]
  },
*/

const DEVLOG_POSTS = [
    {
        id: "fluxo-autenticacao-beta1",
        date: "2026-11-24",
        phase: "BETA 1",
        category: "Backend",
        title: "Fluxo de autenticação da BETA 1 ganha novo avanço",
        summary: "A implementação de cadastro, verificação de conta por e-mail e login começa a consolidar o núcleo seguro da plataforma.",
        content: [
            "Nesta etapa da BETA 1, o backend foi concentrado na definição do fluxo completo de identidade: cadastro de usuário, validação de e-mail, autenticação e recuperação segura de sessão.",
            "O trabalho também prepara a integração com login Google no Flutter Web, mantendo contratos claros entre frontend e API. Os próximos marcos incluem testes de cenários de falha, expiração de tokens e gestão administrativa de usuários.",
            "Validações, mensagens de erro e estados de conta continuam evoluindo junto com os testes automatizados, para que o comportamento da autenticação seja previsível tanto na interface quanto nos clientes da API."
        ],
        links: [
            { label: "Organização no GitHub", url: "https://github.com/TermiAPILabs" }
        ]
    },
    {
        id: "governanca-open-source-mit",
        date: "2026-11-19",
        phase: "Infra",
        category: "Open Source",
        title: "Governança open-source e proteção da organização",
        summary: "Licença MIT, políticas de contribuição e proteção de branches estabelecem bases mais claras para colaboração pública.",
        content: [
            "A organização passou a adotar a licença MIT como base legal do projeto, garantindo uma distribuição aberta e objetiva dos componentes da plataforma.",
            "Também foram definidos os primeiros controles de governança: proteção da branch principal, revisão de alterações e organização dos repositórios Backend e Frontend. Essa camada é essencial para manter qualidade à medida que novas pessoas contribuem.",
            "Os próximos documentos de apoio devem detalhar convenções de commits, processo de pull requests e padrões mínimos para abertura de issues."
        ],
        links: [
            { label: "Licença MIT", url: "https://opensource.org/license/mit" }
        ]
    },
    {
        id: "arquitetura-spring-flutter",
        date: "2026-11-12",
        phase: "Infra",
        category: "Arquitetura",
        title: "Arquitetura separada: Spring Boot e Flutter Web",
        summary: "Backend Java em Docker e frontend em Flutter Web são formalizados como repositórios independentes com responsabilidades bem definidas.",
        content: [
            "A TermiAPILabs começou a ser estruturada em duas frentes independentes: uma API em Java com Spring Boot executada em contêiner Docker e uma aplicação Flutter Web responsável pela experiência do usuário.",
            "Essa separação permite evoluir contratos HTTP, infraestrutura e interface sem acoplamento direto. Cada repositório poderá ter seu próprio ciclo de testes, versões e automações.",
            "A definição inicial deixa claro que o backend será a fonte de regras de negócio e segurança, enquanto o frontend concentra navegação, estados de interface e consumo dos endpoints documentados pela plataforma."
        ]
    }
];
