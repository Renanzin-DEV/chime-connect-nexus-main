🫂 Chime Connect - Nexus
    
        - O Chime Connect é uma plataforma inovadora projetada para ser um Hub social e técnico. Sua missão é conectar a comunidade, permitindo que os usuários não apenas compartilhem seus pensamentos e interajam socialmente, mas também tenham um espaço dedicado para postar e discutir trechos de código, criando um ambiente único para aprendizado e colaboração.

    🚀 Arquitetura e Tecnologia

        - O desenvolvimento do Chime Connect foi focado em entregar uma experiência de usuário e de desenvolvedor de alta qualidade, utilizando as ferramentas mais modernas do ecossistema JavaScript.

        O projeto é primariamente um aplicativo Single Page Application (SPA) construído com React, a biblioteca líder para construção de interfaces. Para garantir velocidade e uma experiência de desenvolvimento ágil, utilizamos o Vite como nossa ferramenta de build. A segurança e a manutenibilidade do código são reforçadas com o uso de TypeScript, que introduz tipagem estática.

    Tecnologias-Chave

    - Estilização: Utilizamos o Tailwind CSS, um framework utilitário, para garantir que o desenvolvimento da interface seja rápido e que o design seja consistente e responsivo.

    - Componentes de UI: Nossa biblioteca de componentes é baseada na coleção Shadcn UI. Essa escolha nos permite ter acesso a componentes de alta qualidade, acessíveis (baseados em Radix UI) e facilmente customizáveis com Tailwind CSS, que podem ser encontrados na pasta src/components/ui/.

    - Gerenciamento de Estado: A arquitetura do estado global utiliza a Context API do React (como visto em AuthContext.tsx), complementada por Custom Hooks (como use-mobile.tsx) para encapsular lógicas complexas e torná-las reutilizáveis.

    - Gerenciamento de Pacotes: O projeto utiliza o Bun para gerenciamento de dependências, garantindo instalações e inicializações de projeto extremamente rápidas.

    🛠️ Como Iniciar o Projeto Localmente

        - Para rodar o Chime Connect em sua máquina para desenvolvimento, siga os passos abaixo. Certifique-se de ter o Node.js e o Bun instalados.

        - Clonagem do Repositório: Obtenha o código-fonte clonando o repositório e navegando até o diretório do projeto.

        - Instalação de Dependências: Execute bun install no terminal para baixar todas as dependências do projeto, conforme especificado no bun.lockb.

        - Configuração de Ambiente: Crie o arquivo .env na raiz para definir as variáveis de ambiente necessárias para a aplicação. As tipagens dessas variáveis podem ser verificadas em vite-env.d.ts.

        - Execução: Inicie o servidor de desenvolvimento com o comando bun dev. O site estará disponível em http://10.109.205.19:8080/ .

    💡 Funcionalidades Atuais

        - A plataforma já possui diversas funcionalidades essenciais para uma rede social focada em tecnologia:

        - Feed Integrado: Uma área dinâmica para visualizar e interagir com as postagens de outros usuários.

        - Criação de Conteúdo: O usuário pode alternar entre a criação de postagens de Texto simples ou postagens dedicadas a Código.

        - Sistema de Usuário: Inclui telas completas de autenticação (Login.tsx, Register.tsx) e uma área protegida de Dashboard.tsx.

        - Gerenciamento: Telas dedicadas para Profile.tsx e Settings.tsx que permitem ao usuário gerenciar sua conta e informações.