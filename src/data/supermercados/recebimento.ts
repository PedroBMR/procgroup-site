/**
 * /recebimento-de-mercadorias-com-video: o ângulo seguro de "prevenção de
 * perdas" (estudo de 2026-12-08). Só o que está no painel "Logística e
 * mobilidade" da página de supermercados; nada de contagem de volumes,
 * reconhecimento facial ou vigilância de funcionário. A Proc fornece a
 * tecnologia e não opera o monitoramento.
 */
import type { Pagina } from "../preview/blocos";

export const recebimento: Pagina = {
  hero: {
    eyebrow: "Supermercados · Recebimento",
    titulo: "Recebimento de mercadorias com vídeo e IA na doca.",
    lead: "Câmeras com IA que registram a chegada do veículo, a placa, o tempo na doca e a conferência de carga e descarga.",
  },
  blocos: [
    {
      titulo: "O que fica registrado na doca",
      itensEstilo: "check",
      itens: [
        "Chegada e saída de veículos",
        "Leitura de placa",
        "Tempo de permanência na doca",
        "Registro visual de eventos",
        "Conferência de carga e descarga",
        "Acesso a áreas configuradas",
        "Alertas quando algo sai do esperado",
      ],
    },
    {
      titulo: "Começa pelas câmeras que a loja já tem",
      paragrafos: [
        "Sempre que tecnicamente possível, a Plataforma Proc trabalha com câmeras, DVRs e NVRs já instalados. Quando falta câmera, o equipamento é locado.",
      ],
      fluxo: ["Avaliação das câmeras", "Definição dos analíticos", "Implantação", "Acompanhamento e evolução"],
    },
    {
      titulo: "Precisão e LGPD",
      paragrafos: [
        "A precisão depende da posição da câmera, da iluminação e do ambiente. A IA gera indícios e alertas para a equipe, e a decisão continua sendo do supermercado.",
        "O supermercado define a finalidade, quem acessa as imagens e por quanto tempo elas ficam guardadas.",
      ],
    ctas: [
      { label: "Falar com um especialista", href: "/contato" },
      { label: "Ver todas as soluções para supermercados", href: "/tecnologia-para-supermercados" },
    ],
    },
  ],
};
