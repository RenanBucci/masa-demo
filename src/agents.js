// A deterministic, credential-free illustration of the MASA agent pipeline.
// It does not call an LLM or the private production agents.
export function runAgents(input) {
  const message = input.trim();
  const text = message.toLocaleLowerCase('pt-BR');
  const stop = /\b(parar|pare|cancelar|não quero|nao quero)\b/u.test(text);
  const price = /\b(preço|preco|valor|custa|quanto)\b/u.test(text);
  const agent = stop ? 'Encerramento' : price ? 'Especialista em oferta' : 'Atendimento';
  const intention = stop ? 'Pedido de encerramento' : price ? 'Pergunta sobre preço' : 'Interesse ou dúvida';
  const answer = stop
    ? 'Claro, vou encerrar por aqui. Obrigado pela conversa!'
    : price
      ? 'Esta é uma demonstração com um produto fictício. Uma oferta real seria consultada na base configurada pelo responsável.'
      : 'Olá! Posso ajudar a entender sua necessidade. O que você gostaria de saber sobre a solução demonstrativa?';
  return { answer, trace: [
    { step: 'Análise', detail: intention },
    { step: 'Estratégia', detail: `Roteamento para ${agent}` },
    { step: 'Resposta', detail: `Resposta simulada por ${agent}` }
  ] };
}
