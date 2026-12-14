export type Locale = "pt" | "en";

export const locales: Locale[] = ["pt", "en"];

export const profile = {
  name: "Thiago Zardo",
  email: "tzardo.developer@gmail.com",
  linkedin: "https://www.linkedin.com/in/thiago-jarilho-zardo/",
  github: "https://github.com/ThiagoZardo",
  location: "Brazil · GMT−3",
};

export const stack = [
  [
    ["Node.js", "nodedotjs"],
    ["TypeScript", "typescript"],
    ["NestJS", "nestjs"],
    ["PHP", "php"],
    [".NET", "dotnet"],
  ],
  [
    ["React", "react"],
    ["React Native", "react"],
    ["Next.js", "nextdotjs"],
    ["Vue.js", "vuedotjs"],
    ["Expo", "expo"],
  ],
  [
    ["AWS", "aws"],
    ["Google Cloud", "googlecloud"],
    ["Docker", "docker"],
    ["Kubernetes", "kubernetes"],
    ["Terraform", "terraform"],
  ],
  [
    ["MySQL", "mysql"],
    ["MariaDB", "mariadb"],
    ["Prisma", "prisma"],
  ],
] as const;

type Experience = {
  name: string;
  website?: string;
  mark?: string;
  roles: string[];
  contributions: string[];
  technologies: string[];
};
type CaseStudy = {
  id: "sandbox" | "pipeline" | "diagnosis" | "automation";
  title: string;
  problem: string;
  action: string;
  result: string;
  steps: [string, string, string];
};
export type PortfolioContent = {
  skip: string;
  navigation: string;
  language: string;
  top: string;
  resume: string;
  nav: { label: string; href: string }[];
  hero: {
    location: string;
    summary: string;
    experience: string;
    work: string;
    featured: string;
    title: string;
    detail: string;
    link: string;
  };
  experience: string;
  companies: Experience[];
  work: string;
  labels: [string, string, string];
  cases: CaseStudy[];
  investigation: string;
  chain: [string, string][];
  phases: { title: string; description: string }[];
  technologies: string;
  groups: [string, string, string, string];
  ai: string;
  aiDescription: string;
  proof: string;
  quotes: { quote: string; author: string; role: string }[];
  carousel: { previous: string; next: string; select: string; pause: string; play: string };
  contact: { title: string; body: string; email: string; copy: string; copied: string; failed: string };
};
export const content: Record<Locale, PortfolioContent> = {
  pt: {
    skip: "Pular para o conteúdo",
    navigation: "Navegação principal",
    language: "Ver em inglês",
    top: "Voltar ao topo",
    resume: "Currículo (PDF)",
    nav: [
      { label: "Experiência", href: "#experience" },
      { label: "Cases", href: "#work" },
      { label: "Tecnologias", href: "#capabilities" },
      { label: "Recomendações", href: "#proof" },
      { label: "Contato", href: "#contact" },
    ],
    hero: {
      location: "Brasil · Remoto",
      summary:
        "Desenvolvo aplicações web e mobile e integro APIs. Acompanho o software até a produção, da automação de deploys à investigação de incidentes.",
      experience: "Ver experiência",
      work: "Explorar cases",
      featured: "Case em destaque",
      title: "Testes fora de produção",
      detail: "Criei um ambiente Sandbox para a equipe validar mudanças sem interferir no sistema em uso.",
      link: "Conhecer o Sandbox",
    },
    experience: "Experiência profissional",
    companies: [
      {
        name: "Atuação atual",
        technologies: ["Node.js", "TypeScript", "React Native", "AWS", "CI/CD", "MySQL"],
        roles: ["Full Stack Developer · fev 2026 – presente"],
        contributions: [
          "Desenvolvo aplicações web e mobile e integro serviços financeiros ao backend.",
          "Criei o Sandbox, automatizei etapas de deploy e investigo falhas até validar a correção em produção.",
        ],
      },
      {
        name: "Mosyle",
        technologies: ["React Native", "Node.js", "PHP", ".NET", "C#", "AWS", "Microservices"],
        website: "https://mosyle.com/",
        roles: ["Full Stack Developer · jul 2025 – jan 2026"],
        contributions: [
          "Desenvolvi funcionalidades e integrações para uma plataforma de gestão e segurança de dispositivos Apple.",
          "Modernizei código legado e colaborei com equipes internacionais na resolução de problemas em produção.",
        ],
        mark: "mosyle",
      },
      {
        name: "SolarMarket",
        technologies: ["TypeScript", "Node.js", "NestJS", "React", "Vue", "AWS", "GCP", "Kubernetes"],
        website: "https://www.solarmarket.com.br/",
        roles: ["DevOps Engineer · set 2024 – jul 2025", "Full Stack Developer · ago 2022 – ago 2024"],
        contributions: [
          "Desenvolvi aplicações para vendas, financiamento e simulações no setor de energia solar.",
          "Na transição para DevOps, trabalhei com pipelines de CI/CD, infraestrutura em nuvem e custos operacionais.",
        ],
        mark: "solar",
      },
      {
        name: "Control 361",
        technologies: ["React Native", "REST", "Fastlane", "Android", "iOS"],
        website: "https://control361.com.br/",
        roles: ["Full Stack Developer · fev – jul 2024 (temporário)"],
        contributions: [
          "Desenvolvi aplicativos Android e iOS com React Native e integração com APIs REST.",
          "Gerenciei versões na Google Play e na App Store e automatizei o deploy para iOS com Fastlane.",
        ],
        mark: "control",
      },
    ],
    work: "Cases de engenharia",
    labels: ["Problema", "Minha atuação", "Resultado"],
    cases: [
      {
        id: "sandbox",
        title: "Ambiente Sandbox",
        problem: "Parte das mudanças era validada diretamente em produção.",
        action:
          "Configurei infraestrutura, aplicações e serviços em um ambiente isolado e orientei a equipe na adoção do novo fluxo.",
        result: "A equipe passou a testar mudanças antes de publicá-las.",
        steps: ["Código", "Sandbox", "Validação"],
      },
      {
        id: "pipeline",
        title: "Pipeline de deploy",
        problem: "Etapas manuais dificultavam repetir uma entrega em ambientes diferentes.",
        action:
          "Conectei o versionamento do código à configuração dos ambientes e automatizei etapas de entrega das aplicações e serviços.",
        result: "Menos etapas manuais e um processo consistente entre ambientes.",
        steps: ["Versão", "Pipeline", "Deploy"],
      },
      {
        id: "diagnosis",
        title: "Diagnóstico em produção",
        problem: "Um erro no aplicativo pode ter origem na API, nos dados ou em um serviço externo.",
        action:
          "Cruzo logs, requisições e alterações de configuração. Depois da correção, repito o fluxo que apresentou a falha.",
        result: "A equipe consegue verificar a correção no mesmo cenário em que o erro apareceu.",
        steps: ["Sintoma", "Causa", "Correção"],
      },
      {
        id: "automation",
        title: "Automação com IA",
        problem: "Verificações repetitivas consumiam tempo de desenvolvimento.",
        action:
          "Integrei agentes e Claude Code à análise de tarefas e à execução de verificações. Reviso os resultados antes de incorporar as mudanças.",
        result: "A equipe dedica menos tempo a tarefas manuais e mantém o controle das decisões técnicas.",
        steps: ["Tarefa", "Agente", "Revisão"],
      },
    ],
    investigation: "Do sintoma à causa raiz",
    chain: [
      ["Aplicativo", "Sintoma observado"],
      ["API", "Contexto da requisição"],
      ["Regra de negócio", "Regra executada"],
      ["Banco de dados", "Estado dos dados"],
      ["Integração", "Resposta da dependência"],
      ["Infraestrutura", "Ambiente em execução"],
    ],
    phases: [
      { title: "Observar", description: "Reúno logs, erros, contexto e o comportamento esperado." },
      {
        title: "Isolar",
        description: "Comparo os dados de cada etapa para descobrir onde o comportamento muda.",
      },
      { title: "Validar", description: "Confirmo a causa e percorro o caminho novamente após a correção." },
    ],
    technologies: "Tecnologias e ferramentas",
    groups: ["Backend", "Web & Mobile", "Cloud & DevOps", "Dados"],
    ai: "Engenharia assistida por IA",
    aiDescription:
      "Uso Claude Code e agentes para analisar tarefas e automatizar verificações. A revisão técnica continua comigo.",
    proof: "Recomendações",
    quotes: [
      {
        quote:
          "Desenvolvedor dedicado, comprometido com a qualidade das entregas e com grande responsabilidade sobre metas e prazos.",
        author: "Caique Rechi",
        role: "Backend Developer PHP Pleno",
      },
      {
        quote:
          "Profissional excepcional, sempre disposto a ajudar e peça-chave nas áreas de Desenvolvimento e DevOps.",
        author: "Leonardo Henrique Da Silva Paixão",
        role: "QA Engineer Pleno",
      },
      {
        quote:
          "Profissional versátil, com progresso notável e capacidade de atuar em back end, front end e desenvolvimento mobile.",
        author: "Jonathan Cardoso",
        role: "Full Stack Software Engineer",
      },
      {
        quote:
          "Fundamental para o projeto, guiando dúvidas do grupo, apoiando a equipe e demonstrando forte habilidade em JavaScript e React.",
        author: "Arthur Barros",
        role: "Full Stack Developer",
      },
    ],
    carousel: {
      previous: "Recomendação anterior",
      next: "Próxima recomendação",
      select: "Selecionar recomendação",
      pause: "Pausar rotação",
      play: "Retomar rotação",
    },
    contact: {
      title: "Vamos conversar?",
      body: "Estou aberto a oportunidades remotas e internacionais e a projetos que envolvam desenvolvimento, integrações e infraestrutura em nuvem.",
      email: "Enviar e-mail",
      copy: "Copiar e-mail",
      copied: "E-mail copiado",
      failed: "Selecione e copie o endereço abaixo.",
    },
  },
  en: {
    skip: "Skip to content",
    navigation: "Main navigation",
    language: "View in Portuguese",
    top: "Back to top",
    resume: "Résumé (PDF)",
    nav: [
      { label: "Experience", href: "#experience" },
      { label: "Work", href: "#work" },
      { label: "Skills", href: "#capabilities" },
      { label: "Recommendations", href: "#proof" },
      { label: "Contact", href: "#contact" },
    ],
    hero: {
      location: "Brazil · Remote",
      summary:
        "I build web and mobile applications and integrate APIs. I stay involved through release and beyond, automating deployments and troubleshooting production incidents.",
      experience: "View experience",
      work: "Explore work",
      featured: "Featured work",
      title: "Testing outside production",
      detail: "I built a sandbox where the team could validate changes without affecting the live system.",
      link: "Explore the sandbox",
    },
    experience: "Professional experience",
    companies: [
      {
        name: "Current work",
        technologies: ["Node.js", "TypeScript", "React Native", "AWS", "CI/CD", "MySQL"],
        roles: ["Full Stack Developer · Feb 2026 – present"],
        contributions: [
          "I build web and mobile applications and integrate financial services with backend systems.",
          "I built the sandbox and automated deployment steps. I also investigate incidents and verify fixes in production.",
        ],
      },
      {
        name: "Mosyle",
        technologies: ["React Native", "Node.js", "PHP", ".NET", "C#", "AWS", "Microservices"],
        website: "https://mosyle.com/",
        roles: ["Full Stack Developer · Jul 2025 – Jan 2026"],
        contributions: [
          "I developed features and integrations for an Apple device management and security platform.",
          "I modernized legacy code and worked with international teams to resolve production issues.",
        ],
        mark: "mosyle",
      },
      {
        name: "SolarMarket",
        technologies: ["TypeScript", "Node.js", "NestJS", "React", "Vue", "AWS", "GCP", "Kubernetes"],
        website: "https://www.solarmarket.com.br/",
        roles: ["DevOps Engineer · Sep 2024 – Jul 2025", "Full Stack Developer · Aug 2022 – Aug 2024"],
        contributions: [
          "I built web applications for sales, financing and simulations in the solar industry.",
          "After moving into DevOps, I worked on CI/CD pipelines, cloud infrastructure and operating costs.",
        ],
        mark: "solar",
      },
      {
        name: "Control 361",
        technologies: ["React Native", "REST", "Fastlane", "Android", "iOS"],
        website: "https://control361.com.br/",
        roles: ["Full Stack Developer · Feb – Jul 2024 (temporary)"],
        contributions: [
          "I built Android and iOS apps with React Native and integrated them with REST APIs.",
          "I managed releases on Google Play and the App Store and automated iOS deployments with Fastlane.",
        ],
        mark: "control",
      },
    ],
    work: "Engineering case studies",
    labels: ["Problem", "My contribution", "Outcome"],
    cases: [
      {
        id: "sandbox",
        title: "Sandbox environment",
        problem: "Some changes were still being tested directly in production.",
        action:
          "I set up isolated infrastructure, applications and services, then walked the team through the new workflow.",
        result: "The team could test changes before releasing them.",
        steps: ["Code", "Sandbox", "Validation"],
      },
      {
        id: "pipeline",
        title: "Deployment pipeline",
        problem: "Manual steps made releases hard to reproduce across environments.",
        action:
          "I connected version control to environment configuration and automated deployment steps for applications and services.",
        result: "Fewer manual steps and a consistent release process across environments.",
        steps: ["Version", "Pipeline", "Deploy"],
      },
      {
        id: "diagnosis",
        title: "Production troubleshooting",
        problem: "An error in a mobile app can originate in an API, a database or an external service.",
        action:
          "I compare logs, requests and configuration changes. Once the fix is in place, I retrace the original steps.",
        result: "The team can verify the fix under the same conditions that triggered the failure.",
        steps: ["Symptom", "Cause", "Fix"],
      },
      {
        id: "automation",
        title: "AI-assisted automation",
        problem: "Repetitive checks were taking time away from development.",
        action:
          "I integrated agents and Claude Code into task analysis and automated checks. I review the output before applying changes.",
        result: "Less manual work for the team while engineers retain control of technical decisions.",
        steps: ["Task", "Agent", "Review"],
      },
    ],
    investigation: "From symptom to root cause",
    chain: [
      ["Mobile app", "Observed symptom"],
      ["API", "Request context"],
      ["Business logic", "Executed rule"],
      ["Database", "Data state"],
      ["Integration", "Dependency response"],
      ["Infrastructure", "Runtime environment"],
    ],
    phases: [
      { title: "Observe", description: "Collect logs, errors, context and the expected behavior." },
      { title: "Isolate", description: "Compare the data at each step to find where the behavior changes." },
      { title: "Validate", description: "Confirm the cause and retrace the path after the fix." },
    ],
    technologies: "Technologies and tools",
    groups: ["Backend", "Web & Mobile", "Cloud & DevOps", "Data"],
    ai: "AI-assisted engineering",
    aiDescription:
      "I use Claude Code and agents to analyze tasks and automate checks. I review the results myself.",
    proof: "Recommendations",
    quotes: [
      {
        quote:
          "A dedicated developer, committed to delivery quality and highly responsible with goals and deadlines.",
        author: "Caique Rechi",
        role: "Backend Developer",
      },
      {
        quote:
          "An exceptional professional, always willing to help and a key contributor across Development and DevOps.",
        author: "Leonardo Henrique Da Silva Paixão",
        role: "QA Engineer",
      },
      {
        quote:
          "A versatile professional, with remarkable growth and the ability to work across back end, front end and mobile development.",
        author: "Jonathan Cardoso",
        role: "Full Stack Software Engineer",
      },
      {
        quote:
          "Fundamental to the project, guiding the team, answering questions and demonstrating strong JavaScript and React skills.",
        author: "Arthur Barros",
        role: "Full Stack Developer",
      },
    ],
    carousel: {
      previous: "Previous recommendation",
      next: "Next recommendation",
      select: "Select recommendation",
      pause: "Pause rotation",
      play: "Resume rotation",
    },
    contact: {
      title: "Let’s talk",
      body: "I’m open to remote and international roles and projects involving application development, integrations and cloud infrastructure.",
      email: "Send an email",
      copy: "Copy email",
      copied: "Email copied",
      failed: "Select and copy the address below.",
    },
  },
};
