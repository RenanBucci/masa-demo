import test from 'node:test';
import assert from 'node:assert/strict';
import {runAgents} from '../src/agents.js';
test('direciona pergunta sobre preço para a oferta', () => { const r=runAgents('Qual o preço?'); assert.match(r.trace[1].detail,/oferta/i); assert.match(r.answer,/fictício/); });
test('respeita pedido de encerramento', () => { const r=runAgents('Quero parar'); assert.match(r.trace[1].detail,/encerramento/i); assert.match(r.answer,/encerrar/i); });
test('usa atendimento para dúvida geral', () => { const r=runAgents('Como funciona?'); assert.match(r.trace[1].detail,/Atendimento/); assert.equal(r.trace.length,3); });
