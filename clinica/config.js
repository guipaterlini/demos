// =============================================================
//  ARQUIVO DE CONFIGURAÇÃO DA PÁGINA
//  Para criar a página de outra clínica: copie a pasta inteira
//  e troque só os textos abaixo (entre aspas). Não precisa mexer
//  no index.html.
// =============================================================
window.CLINICA = {
  nome: "Clínica Aurora Estética",          // nome fictício (demo)
  cidade: "Sua cidade - UF",
  corPrincipal: "#b5838d",
  corEscura: "#6d4c57",
  whatsapp: "5500000000000",                 // só números, com DDI e DDD
  mensagemWhatsapp: "Olá! Vim pelo site e quero agendar uma avaliação.",
  googleAnalyticsId: "",                     // ex.: G-XXXXXXX (deixe vazio na demo)
  metaPixelId: "",                           // ex.: 1234567890 (deixe vazio na demo)

  titulo: "Pele bonita e saudável, com tratamento feito para você",
  subtitulo: "Avaliação personalizada, protocolos seguros e equipe especializada. Agende sua avaliação e descubra o melhor tratamento para o seu objetivo.",
  chamada: "Agendar minha avaliação",

  beneficios: [
    { icone: "✨", titulo: "Avaliação individual", texto: "Cada protocolo começa por uma análise da sua pele e do seu objetivo." },
    { icone: "🩺", titulo: "Profissionais habilitados", texto: "Procedimentos feitos por equipe com formação na área." },
    { icone: "🕒", titulo: "Horários flexíveis", texto: "Atendimento também no início da noite e aos sábados." },
    { icone: "💳", titulo: "Facilidade no pagamento", texto: "Parcelamento e pacotes com condição especial." }
  ],

  tratamentos: [
    { nome: "Limpeza de pele profunda", texto: "Remove impurezas e devolve o viço da pele." },
    { nome: "Peeling", texto: "Melhora textura, manchas e uniformiza o tom." },
    { nome: "Microagulhamento", texto: "Estimula colágeno e suaviza marcas." },
    { nome: "Drenagem linfática", texto: "Reduz inchaço e traz sensação de leveza." }
  ],

  depoimentos: [
    { nome: "Cliente A.", texto: "Exemplo de depoimento. Na versão final entram os depoimentos reais da clínica." },
    { nome: "Cliente B.", texto: "Exemplo de depoimento. Atendimento atencioso e resultado natural." },
    { nome: "Cliente C.", texto: "Exemplo de depoimento. Ambiente acolhedor e equipe muito cuidadosa." }
  ],

  perguntas: [
    { p: "A avaliação é paga?", r: "Defina aqui a política da clínica (ex.: avaliação gratuita na primeira visita)." },
    { p: "Quantas sessões vou precisar?", r: "Depende do tratamento e do objetivo. Na avaliação montamos um plano com o número estimado de sessões." },
    { p: "Os procedimentos doem?", r: "A maioria é bem tolerada. Usamos técnicas para deixar você confortável." },
    { p: "Onde fica a clínica?", r: "Endereço completo e link do mapa entram aqui." }
  ]
};
