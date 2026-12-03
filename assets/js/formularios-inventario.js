// Formulário da página de Inventário (3 toques; as respostas vão pelo WhatsApp)
(function () {
  var root = document.getElementById("formulario");
  if (!root || !window.WBWizard) return;
  WBWizard.mount(root, {
    id: "inventario",
    track: root.getAttribute("data-track") || "inventario",
    titulo: "Análise do inventário",
    subtitulo: "Gratuita · 3 toques e você fala com o advogado",
    intro: "Olá, Dr. Willian! Preciso de orientação sobre um inventário.",
    origemTexto: "Preenchi o formulário na página de Inventário do site.",
    botao: "Enviar para o advogado no WhatsApp",
    aviso: "o preenchimento não define se o inventário pode ser feito em cartório, nem os custos. Isso depende da análise dos documentos pelo advogado.",
    consentimento: "Autorizo o envio destas informações ao escritório Willian Bocalon Advocacia pelo WhatsApp, para a análise do inventário.",
    msgDireta: "Olá, Dr. Willian! Vim pela página de Inventário do site e preciso de orientação sobre um inventário.",
    ordem: ["falecimento", "acordo", "bens"],
    steps: [
      { id: "falecimento", rotulo: "Falecimento", pergunta: "Quando foi o falecimento?", tipo: "escolha",
        opcoes: ["Há menos de 2 meses", "De 2 meses a 1 ano", "De 1 a 5 anos", "Há mais de 5 anos"] },
      { id: "acordo", rotulo: "Herdeiros de acordo", pergunta: "Os herdeiros estão de acordo sobre a divisão dos bens?", tipo: "escolha",
        opcoes: ["Sim, todos de acordo", "Não, há discordância", "Ainda não conversamos"] },
      { id: "bens", rotulo: "Bens deixados", pergunta: "Que bens a pessoa deixou?", tipo: "multi", dica: "Pode marcar mais de um.",
        opcoes: ["Imóvel na cidade (casa, apartamento ou terreno)", "Terra ou imóvel rural", "Veículo (carro, moto ou caminhão)", "Dinheiro em banco ou aplicações", "Empresa ou cotas de empresa", "Só FGTS, PIS ou pequenos valores"] }
    ]
  });
  WBWizard.esconderBarra(root);
})();
