/**
 * /servidor-para-supermercado: página de busca para "servidor para
 * supermercado" e "ERP em nuvem". Não promete PDV vendendo sem internet: isso
 * depende do sistema de cada cliente.
 */
import type { Pagina } from "../preview/blocos";

export const servidor: Pagina = {
  hero: {
    eyebrow: "Supermercados · Servidor",
    titulo: "Servidor para supermercado: o ERP em nuvem, com datacenter em Pato Branco.",
    lead: "O sistema de gestão das lojas num ambiente com backup, acompanhamento 24/7 e equipe na região.",
  },
  blocos: [
    {
      titulo: "Quando o ERP para, a rede inteira sente",
      paragrafos: [
        "Compras, vendas, estoque, fiscal, financeiro, preços e cadastro de produtos dependem do servidor onde o ERP roda.",
        "Um servidor dentro da loja, sem cópia fora dali, deixa a rede dependendo de um equipamento só.",
      ],
    },
    {
      titulo: "Onde o ERP pode rodar",
      colunas: 2,
      cards: [
        {
          titulo: "Proc Cloud",
          paragrafos: ["Infraestrutura própria da Proc em Pato Branco (PR), com gestão técnica da nossa equipe."],
        },
        {
          titulo: "Oracle Cloud Infrastructure",
          paragrafos: ["Para projetos corporativos, com a Proc na gestão técnica do ambiente OCI."],
        },
      ],
    },
    {
      fluxoTitulo: "Do dimensionamento à evolução",
      fluxo: ["Dimensionamento", "Implantação", "Gerenciamento", "Acompanhamento 24/7", "Segurança", "Backup", "Suporte", "Evolução"],
    },
    {
      titulo: "Backup local e em nuvem",
      paragrafos: [
        "O backup local serve para recuperar rápido, dentro da loja. O backup em nuvem guarda uma cópia fora dela.",
        "Frequência, retenção e escopo são definidos com você, conforme o ambiente e o contrato.",
      ],
    ctas: [
      { label: "Falar com um especialista", href: "/contato" },
      { label: "Ver todas as soluções para supermercados", href: "/tecnologia-para-supermercados" },
    ],
    },
  ],
};
