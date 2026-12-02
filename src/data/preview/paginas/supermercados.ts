/**
 * Página de Tecnologia para Supermercados (/tecnologia-para-supermercados).
 *
 * Criada em 2026-12-02 como a versão indexável da experiência comercial de
 * /supermercados/ (HTML avulso, noindex, feito para o time comercial mandar por
 * link). O texto sai do briefing do comercial, com os mesmos ajustes daquela
 * peça para caber nos limites da Proc:
 *   - "mais de 12 anos" virou "desde 2014" (números liberados: só 200+ e 10+);
 *   - sem lista de pessoas em atenção nem frequência de cliente por facial;
 *   - gôndola, ruptura e tempo de espera entram como projeto sob avaliação;
 *   - em videomonitoramento, quem acompanha é a equipe do supermercado; a Proc
 *     acompanha só os ambientes de TI e de nuvem (exceção de TI gerenciada).
 *
 * A ordem dos blocos é a ordem da página. Se mudar aqui, muda no .astro junto.
 */
import type { Pagina } from "../blocos";

export const supermercados: Pagina = {
  hero: {
    eyebrow: "Tecnologia para supermercados",
    titulo: "Tecnologia que acompanha o ritmo do supermercado.",
    lead: "Infraestrutura de TI, hospedagem do ERP em nuvem, backup, checklist de abertura de loja e visão computacional para redes supermercadistas. Desde 2014, a Proc sustenta a tecnologia de operações que não podem parar.",
  },
  blocos: [
    {
      id: "operacao",
      titulo: "No supermercado, a tecnologia não pode parar.",
      paragrafos: [
        "O ERP, os PDVs, as balanças, a comunicação entre lojas, os servidores, a rede e os sistemas de gestão são fundamentais para que cada unidade funcione, os clientes sejam atendidos e o negócio continue operando.",
        "A Proc cuida da infraestrutura que sustenta essa operação e desenvolve tecnologia própria de visão computacional, que transforma as imagens das câmeras em dados para a gestão, os processos e a segurança.",
      ],
      itensTitulo: "O que precisa estar funcionando em cada loja:",
      itens: ["ERP", "PDVs", "Balanças", "Comunicação entre lojas e matriz", "Servidores", "Rede e links de internet"],
    },
    {
      id: "infraestrutura",
      titulo: "Infraestrutura de TI para supermercados",
      subtitulo: "Quando a tecnologia falha, o supermercado sente.",
      paragrafos: [
        "A Proc atua na sustentação e governança da infraestrutura de TI de redes supermercadistas, com monitoramento, gerenciamento e suporte técnico especializado para manter os ambientes estáveis, seguros e disponíveis.",
        "Trabalhamos junto com o TI interno, agregando capacidade, ou assumimos o ambiente de ponta a ponta.",
      ],
      itensTitulo: "O que cuidamos:",
      itens: [
        "Sustentação dos ambientes de TI",
        "Servidores",
        "Redes e conectividade",
        "Firewall corporativo",
        "Antivírus corporativo",
        "Segurança cibernética",
        "Backup",
        "Monitoramento proativo",
        "Hardware e equipamentos",
        "Licenciamento Microsoft",
        "Suporte técnico especializado",
      ],
    },
    {
      id: "checklist",
      titulo: "Checklist Inteligente de Abertura de Loja",
      subtitulo: "Antes de abrir as portas, confirme se tudo está funcionando.",
      paragrafos: [
        "Uma solução desenvolvida pela Proc para automatizar a verificação dos sistemas e equipamentos essenciais antes do início do atendimento.",
        "Todos os dias, normalmente entre 6h e 7h, a rotina verifica o ambiente tecnológico da loja e aponta falhas, pendências ou situações que precisam de atenção antes que o primeiro cliente chegue.",
      ],
      itensTitulo: "O que é verificado:",
      itens: ["PDVs", "Cargas", "Balanças", "Comunicação", "Links de internet", "Servidores", "Aplicações", "Backups"],
      fluxoTitulo: "Como funciona",
      fluxo: ["Verificação automática", "Identificação de pendências", "Visualização centralizada", "Atuação preventiva"],
    },
    {
      id: "erp-na-nuvem",
      titulo: "Hospedagem do ERP em nuvem",
      subtitulo: "Seu ERP precisa acompanhar o ritmo de todas as lojas.",
      paragrafos: [
        "Compras, vendas, estoque, fiscal, financeiro, preços e cadastro de produtos dependem de um ERP estável, seguro e disponível. Quando ele fica lento ou indisponível, o impacto atinge várias áreas e unidades da rede.",
        "A Proc hospeda e gerencia o ambiente do ERP na Proc Cloud, nosso datacenter próprio em Pato Branco (PR), ou na Oracle Cloud Infrastructure, com a Proc na gestão técnica. Cuidamos da infraestrutura, do monitoramento, da segurança, do backup e do suporte, conforme o escopo contratado.",
      ],
      itensTitulo: "O que o ambiente entrega:",
      itens: ["Performance", "Disponibilidade", "Segurança", "Escalabilidade", "Monitoramento 24/7", "Backup", "Gestão especializada", "Suporte técnico"],
      fluxoTitulo: "Da implantação à evolução",
      fluxo: ["Dimensionamento", "Implantação", "Gerenciamento", "Monitoramento", "Segurança", "Backup", "Suporte", "Evolução"],
    },
    {
      id: "backup",
      titulo: "Backup local e em nuvem",
      subtitulo: "Seus dados são essenciais. A proteção deles também.",
      paragrafos: [
        "Cadastros, documentos, arquivos fiscais, informações financeiras e dados de sistemas sustentam a continuidade da empresa. Falhas de equipamento, exclusões acidentais e ataques podem comprometer essas informações.",
        "O backup local permite recuperar dados no próprio ambiente. O backup em nuvem guarda uma cópia fora da infraestrutura da loja, como camada adicional de proteção. Frequência, retenção e escopo são definidos com você.",
      ],
      fluxoTitulo: "Duas camadas de proteção",
      fluxo: ["Dados do supermercado", "Backup local", "Backup em nuvem", "Proteção e recuperação"],
    },
    {
      id: "visao-computacional",
      eyebrow: "Plataforma Proc",
      titulo: "Suas câmeras podem fazer muito mais do que gravar.",
      subtitulo: "Visão computacional e vídeo analytics para supermercados.",
      paragrafos: [
        "A Plataforma Proc usa visão computacional e inteligência artificial para transformar as imagens das câmeras em indicadores agregados de fluxo, circulação e permanência.",
      ],
      itensTitulo: "Inteligência comercial e de marketing:",
      itens: [
        "Contagem de pessoas e fluxo por período",
        "Mapas de calor e horários de pico",
        "Circulação e permanência por setor: padaria, açougue, hortifruti, frente de caixas",
        "Monitoramento de filas e aglomeração na frente de caixas",
        "Comparação entre lojas e entre períodos de campanha",
        "Fluxo, ocupação e permanência no estacionamento, com leitura de placas",
      ],
      depois: ["Os indicadores de clientes são agregados e anônimos, sem identificação individual."],
    },
    {
      id: "videomonitoramento",
      titulo: "Videomonitoramento inteligente",
      subtitulo: "Encontre o que aconteceu. Identifique eventos. Receba alertas.",
      paragrafos: [
        "Quando uma ocorrência acontece, achar o momento exato na gravação é demorado. A plataforma amplia a pesquisa e a análise das imagens: sua equipe busca por características, identifica eventos e configura alertas conforme as necessidades da operação.",
      ],
      itens: [
        "Pesquisa de pessoas por cor e tipo de roupa, boné, mochila, bolsa ou sacola",
        "Pesquisa por data, horário, câmera e área",
        "Identificação de veículos por placa, marca, modelo e cor",
        "Alertas de acesso a áreas restritas e de movimentação fora do horário",
        "Alertas de permanência acima do parâmetro configurado",
      ],
      depois: ["A plataforma avisa; a decisão continua sendo da sua equipe."],
    },
    {
      id: "operacao-e-logistica",
      titulo: "Estoque, segurança operacional e docas",
      subtitulo: "Mais visibilidade sobre as áreas de bastidor da loja.",
      itens: [
        "Contagem de estoque visual com alerta de oscilação",
        "Leitura de displays e termômetros",
        "Uso de EPIs e acesso a áreas restritas",
        "Acesso e permanência em câmaras frias",
        "Veículos nas docas, conferência de carga e descarga e recebimento",
        "Monitoramento de gôndolas e possíveis faltas de produto, como projeto sob avaliação em cada loja",
      ],
      depois: ["As regras são definidas pelo supermercado e comunicadas à equipe, com foco em segurança do trabalho e proteção de áreas."],
    },
    {
      id: "cameras-existentes",
      titulo: "Aproveite as câmeras que você já tem.",
      paragrafos: [
        "Sempre que tecnicamente possível, a Plataforma Proc trabalha com câmeras, DVRs e NVRs já instalados. Avaliamos o que pode ser aproveitado e definimos os analíticos adequados para cada área, reduzindo a necessidade de novos equipamentos.",
      ],
      itens: ["Avaliação das câmeras", "Definição dos analíticos", "Implantação", "Acompanhamento e evolução"],
      depois: [
        "Nem todo analítico é compatível com toda câmera, e a precisão depende de posição, iluminação e ambiente. O supermercado define finalidade, acesso e retenção dos dados; reconhecimento facial só é usado quando habilitado, com cadastro prévio e base legal adequada.",
      ],
    },
    {
      id: "suporte",
      titulo: "Suporte técnico 24/7",
      subtitulo: "Sua operação não para. Nosso suporte acompanha.",
      paragrafos: [
        "Nossa equipe acompanha continuamente os ambientes de TI e de nuvem, identifica eventos, atua preventivamente e apoia a resolução de incidentes, com atendimento por telefone, chat e WhatsApp conforme o modelo contratado.",
      ],
      itens: ["Monitoramento", "Gestão", "Prevenção", "Atendimento técnico", "Gestão de incidentes", "Evolução"],
    },
    {
      estilo: "manifesto",
      eyebrow: "Proc Group",
      titulo: "Tecnologia para manter sua operação segura, estável e inteligente.",
      paragrafos: ["Mais de 200 clientes atendidos desde 2014. Conte o desafio da sua rede e nossa equipe comercial indica por onde começar."],
      fecho: ["Sustentar. Proteger. Transformar."],
      ctas: [
        { label: "Fale com um especialista", href: "/contato" },
        { label: "Ver a apresentação interativa", href: "/supermercados/" },
      ],
    },
  ],
};
