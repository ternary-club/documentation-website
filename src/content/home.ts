import type { Localized } from '../lib/locale';

export const repositories = {
  taylor: 'https://github.com/ternary-club/taylor',
  terryc: 'https://github.com/ternary-club/terryc',
  truman: 'https://github.com/ternary-club/truman',
};

export const playgroundUrl = 'https://ternary-play.cdias.dev';

type Feature = { title: string; text: string };

type Home = {
  tagline: string;
  description: string;
  docsButton: string;
  playgroundButton: string;
  animalsTop: string;
  animalsBottom: string;
  features: Feature[];
  demo: {
    title: string;
    intro: string;
    example: string;
    run: string;
    running: string;
    output: string;
    ready: string;
    loading: string;
    exited: (status: number) => string;
    faulted: (fault: string) => string;
    errors: string;
    openPlayground: string;
    sourceLabel: string;
  };
  start: {
    title: string;
    intro: string;
    steps: { title: string; text: string; command?: string }[];
    next: string;
  };
  downloads: {
    title: string;
    intro: string;
    taylor: { name: string; text: string };
    terryc: { name: string; text: string };
    truman: { name: string; text: string };
    release: string;
    source: string;
    imagesTitle: string;
    images: { name: string; text: string; command: string }[];
    playground: string;
    playgroundText: string;
    note: string;
  };
};

export const home: Localized<Home> = {
  en: {
    tagline: 'A virtual ternary computer you can program',
    description:
      'TAYLOR is a virtual processor that computes in balanced ternary. TERRY is its assembly language and TRUMAN a structured language on top. Everything runs on the computer you already have.',
    docsButton: 'Read the docs',
    playgroundButton: 'Open the playground',
    animalsTop: 'That is Terry, the assembler',
    animalsBottom: 'and this is Taylor, the processor',
    features: [
      {
        title: '100% ternary',
        text: 'Meet the trit, balanced ternary and three-valued logic. Learn what a third digit state buys, and what it costs, with the numbers stated correctly.',
      },
      {
        title: '100% virtual',
        text: 'TAYLOR runs ternary programs on ordinary binary hardware, natively or in WebAssembly, with named faults, instruction budgets and full state traces.',
      },
      {
        title: '100% human',
        text: 'Write TERRY or TRUMAN in your browser, step through the processor and read a documentation set generated from the same definition the machine executes.',
      },
    ],
    demo: {
      title: 'Live demo',
      intro:
        'This runs the real TERRY assembler and the real TAYLOR processor, compiled to WebAssembly, inside your browser. Edit the program and run it again.',
      example: 'Example',
      run: 'Run',
      running: 'Running',
      output: 'Output',
      ready: 'Press Run to assemble and execute the program.',
      loading: 'Loading the toolchain',
      exited: status => `Exited with status ${status}.`,
      faulted: fault => `Stopped by the ${fault} fault.`,
      errors: 'Assembly errors',
      openPlayground: 'Open the full playground',
      sourceLabel: 'TERRY source',
    },
    start: {
      title: 'Getting started',
      intro: 'Assemble and run a program in three commands.',
      steps: [
        {
          title: 'Get the tools',
          text: 'Download taylor and terryc from the latest releases, or pull the toolchain image.',
          command: 'docker pull ghcr.io/ternary-club/toolchain',
        },
        {
          title: 'Assemble a program',
          text: 'Save the hello world from the tutorial as hello.try and assemble it into a .ter file.',
          command: 'terryc hello.try -o hello.ter',
        },
        {
          title: 'Run it',
          text: 'TAYLOR loads the .ter file and prints the output.',
          command: 'taylor run hello.ter',
        },
      ],
      next: 'Continue with the first program tutorial',
    },
    downloads: {
      title: 'Downloads and images',
      intro: 'Each link opens the latest release of its repository, with prebuilt binaries for Linux and macOS, and for Windows for TAYLOR and TERRYC.',
      taylor: { name: 'TAYLOR', text: 'The ternary virtual processor.' },
      terryc: { name: 'TERRYC', text: 'The TERRY assembler.' },
      truman: { name: 'TRUMAN', text: 'The structured ternary language compiler.' },
      release: 'Latest release',
      source: 'Source code',
      imagesTitle: 'Docker images',
      images: [
        {
          name: 'ghcr.io/ternary-club/toolchain',
          text: 'The terryc and taylor command line tools.',
          command: 'docker pull ghcr.io/ternary-club/toolchain',
        },
        {
          name: 'ghcr.io/ternary-club/backend',
          text: 'The toolchain behind an HTTP API with strict limits.',
          command: 'docker run -p 8080:8080 ghcr.io/ternary-club/backend',
        },
        {
          name: 'ghcr.io/ternary-club/getting-started',
          text: 'The backend and the playground, served together and usable offline.',
          command: 'docker run -p 8080:8080 ghcr.io/ternary-club/getting-started',
        },
      ],
      playground: 'Playground',
      playgroundText: 'Write, assemble, run and step through programs in the browser. No account, no server.',
      note: 'The images are x86-64 only.',
    },
  },
  'pt-BR': {
    tagline: 'Um computador ternário virtual que você pode programar',
    description:
      'TAYLOR é um processador virtual que calcula em ternário balanceado. TERRY é a sua linguagem assembly e TRUMAN uma linguagem estruturada por cima dela. Tudo roda no computador que você já tem.',
    docsButton: 'Ler a documentação',
    playgroundButton: 'Abrir o playground',
    animalsTop: 'Este é o Terry, o assembler',
    animalsBottom: 'e esta é a Taylor, o processador',
    features: [
      {
        title: '100% ternário',
        text: 'Conheça o trit, o ternário balanceado e a lógica de três valores. Veja o que um terceiro estado por dígito traz, e o que custa, com os números ditos corretamente.',
      },
      {
        title: '100% virtual',
        text: 'A TAYLOR executa programas ternários em hardware binário comum, nativamente ou em WebAssembly, com falhas nomeadas, orçamento de instruções e rastros completos de estado.',
      },
      {
        title: '100% humano',
        text: 'Escreva TERRY ou TRUMAN no navegador, acompanhe o processador passo a passo e leia uma documentação gerada da mesma definição que a máquina executa.',
      },
    ],
    demo: {
      title: 'Demonstração ao vivo',
      intro:
        'Aqui rodam o assembler TERRY e o processador TAYLOR de verdade, compilados para WebAssembly, dentro do seu navegador. Edite o programa e execute de novo.',
      example: 'Exemplo',
      run: 'Executar',
      running: 'Executando',
      output: 'Saída',
      ready: 'Clique em Executar para montar e rodar o programa.',
      loading: 'Carregando as ferramentas',
      exited: status => `Encerrou com status ${status}.`,
      faulted: fault => `Parou pela falha ${fault}.`,
      errors: 'Erros de montagem',
      openPlayground: 'Abrir o playground completo',
      sourceLabel: 'Código-fonte TERRY',
    },
    start: {
      title: 'Primeiros passos',
      intro: 'Monte e execute um programa em três comandos.',
      steps: [
        {
          title: 'Obtenha as ferramentas',
          text: 'Baixe taylor e terryc nas versões mais recentes, ou baixe a imagem toolchain.',
          command: 'docker pull ghcr.io/ternary-club/toolchain',
        },
        {
          title: 'Monte um programa',
          text: 'Salve o hello world do tutorial como hello.try e monte-o em um arquivo .ter.',
          command: 'terryc hello.try -o hello.ter',
        },
        {
          title: 'Execute',
          text: 'A TAYLOR carrega o arquivo .ter e imprime a saída.',
          command: 'taylor run hello.ter',
        },
      ],
      next: 'Continue com o tutorial do primeiro programa',
    },
    downloads: {
      title: 'Downloads e imagens',
      intro: 'Cada link abre a versão mais recente do repositório, com binários prontos para Linux e macOS, e também para Windows na TAYLOR e na TERRYC.',
      taylor: { name: 'TAYLOR', text: 'O processador virtual ternário.' },
      terryc: { name: 'TERRYC', text: 'O assembler da linguagem TERRY.' },
      truman: { name: 'TRUMAN', text: 'O compilador da linguagem ternária estruturada.' },
      release: 'Versão mais recente',
      source: 'Código-fonte',
      imagesTitle: 'Imagens Docker',
      images: [
        {
          name: 'ghcr.io/ternary-club/toolchain',
          text: 'As ferramentas de linha de comando terryc e taylor.',
          command: 'docker pull ghcr.io/ternary-club/toolchain',
        },
        {
          name: 'ghcr.io/ternary-club/backend',
          text: 'As ferramentas por trás de uma API HTTP com limites rígidos.',
          command: 'docker run -p 8080:8080 ghcr.io/ternary-club/backend',
        },
        {
          name: 'ghcr.io/ternary-club/getting-started',
          text: 'O backend e o playground servidos juntos, e que funcionam offline.',
          command: 'docker run -p 8080:8080 ghcr.io/ternary-club/getting-started',
        },
      ],
      playground: 'Playground',
      playgroundText: 'Escreva, monte, execute e acompanhe programas passo a passo no navegador. Sem conta e sem servidor.',
      note: 'As imagens são apenas x86-64.',
    },
  },
};
