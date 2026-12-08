const form = document.querySelector('#chat-form');
const input = document.querySelector('#message');
const messages = document.querySelector('#messages');
const trace = document.querySelector('#trace');
function bubble(text, kind) { const el = document.createElement('div'); el.className = `bubble ${kind}`; el.textContent = text; messages.append(el); messages.scrollTop = messages.scrollHeight; }
form.addEventListener('submit', async event => {
  event.preventDefault(); const message = input.value.trim(); if (!message) return;
  input.value = ''; bubble(message, 'human'); const button = form.querySelector('button'); button.disabled = true;
  try { const res = await fetch('/api/chat', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({message}) }); if (!res.ok) throw new Error('request'); const data = await res.json(); bubble(data.answer, 'bot');
    trace.replaceChildren(...data.trace.map((item, index) => { const li = document.createElement('li'); const b = document.createElement('b'); b.textContent = String(index + 1).padStart(2,'0'); const div = document.createElement('div'); const strong = document.createElement('strong'); strong.textContent = item.step; const p = document.createElement('p'); p.textContent = item.detail; div.append(strong,p); li.append(b,div); return li; }));
  } catch { bubble('Não foi possível obter uma resposta. Tente novamente.', 'bot'); } finally { button.disabled = false; input.focus(); }
});
document.querySelectorAll('[data-prompt]').forEach(button => button.addEventListener('click', () => { input.value = button.dataset.prompt; form.requestSubmit(); }));
