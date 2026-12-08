/**
 * /cpd-terceirizado-para-supermercados: página de busca para "CPD terceirizado",
 * o nome que o setor dá à TI da loja (estudo de palavras-chave de 2026-12-08).
 * Só fatos que já estão na página /tecnologia-para-supermercados.
 */
import type { Pagina } from "../preview/blocos";

export const cpd: Pagina = {
  hero: {
    eyebrow: "Supermercados · CPD",
    titulo: "CPD terceirizado para supermercados, com equipe em Pato Branco.",
    lead: "Servidor, rede, PDV, balança e link entre lojas e matriz sob os cuidados de uma equipe que acompanha o ambiente 24/7.",
  },
  blocos: [
    {
      titulo: "O que o CPD da loja precisa manter funcionando",
      paragrafos: [
        "No supermercado, o CPD é onde ficam o servidor, a rede e a ligação com a matriz. Quando ele para, a frente de caixas sente primeiro.",
      ],
      itensEstilo: "chips",
      itens: ["PDVs", "Balanças e cargas", "Servidor do ERP", "Rede e Wi-Fi", "Link entre lojas e matriz", "Firewall e VPN", "Transmissor de notas fiscais", "Backup"],
    },
    {
      colunas: 2,
      cards: [
        {
          titulo: "A rede já tem TI interno?",
          paragrafos: [
            "A Proc assume a rotina de sustentação, acompanhamento e suporte, e o seu time fica com os projetos e os sistemas.",
          ],
        },
        {
          titulo: "A rede não tem TI interno?",
          paragrafos: [
            "A Proc assume o ambiente inteiro: servidores, rede, segurança, backup e atendimento aos usuários das lojas.",
          ],
        },
      ],
    },
    {
      titulo: "Checklist de abertura da loja",
      paragrafos: [
        "Todos os dias, normalmente entre 6h e 7h, o Checklist Inteligente Proc verifica PDVs, recebimento de cargas, internet, banco de dados, servidores e transmissor de notas fiscais.",
        "Quando algum item falha, a equipe recebe o alerta antes de a loja abrir.",
      ],
    },
    {
      titulo: "Como funciona o atendimento",
      itensEstilo: "numerada",
      itens: [
        "Levantamento do ambiente de cada loja",
        "Definição do modelo e das horas contratadas, que podem ser ajustadas depois",
        "Acompanhamento de servidores, links, serviços e bancos de dados 24/7",
        "Atendimento por telefone, chat e WhatsApp, conforme o modelo contratado",
        "Relatórios e recomendações para o ambiente crescer junto com a rede",
      ],
    ctas: [
      { label: "Falar com um especialista", href: "/contato" },
      { label: "Ver todas as soluções para supermercados", href: "/tecnologia-para-supermercados" },
    ],
    },
  ],
};
