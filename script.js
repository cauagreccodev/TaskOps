const BASE_URL = 'http://127.0.0.1:8000';

let tasks = [];
let editingId = null;

/* ═══════════════════════════════════════════════
   CRUD — TAREFAS
   ═══════════════════════════════════════════════ */

async function fetchTasks() {
  try {
    const res = await fetch(`${BASE_URL}/tasks`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    tasks = data.map(t => ({
      id:                t.id,
      titulo:            t.titulo,
      descricao:         t.descricao,
      status:            t.status,
      prioridade:        t.prioridade,
      responsavel_id:    t.responsavel_id,
      responsavel_nome:  t.responsavel_nome  || 'Sem nome',
      responsavel_email: t.responsavel_email || '—',
      criado_em:         t.criado_em || null
    }));

    renderTable();
    updateStats();
    toast('Tarefas carregadas ✓');
  } catch (e) {
    console.warn('[fetchTasks] Erro:', e.message);
    toast('Erro ao carregar tarefas. O backend está rodando?', true);
  }
}

async function criarTarefa(payload) {
  const res = await fetch(`${BASE_URL}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function atualizarTarefa(id, payload) {
  const res = await fetch(`${BASE_URL}/tasks/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function deletarTarefa(id) {
  const res = await fetch(`${BASE_URL}/tasks/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
}

/* ═══════════════════════════════════════════════
   CRUD — USUÁRIOS
   ═══════════════════════════════════════════════ */

async function buscarOuCriarUsuario(nome, email) {
  if (!nome && !email) return null;

  const res = await fetch(`${BASE_URL}/users`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const usuarios = await res.json();

  const encontrado = usuarios.find(u => u.email === email);
  if (encontrado) return encontrado.id;

  // Não achou — cria novo usuário automaticamente
  const novo = await fetch(`${BASE_URL}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nome: nome || email, email: email || nome }),
  });
  if (!novo.ok) throw new Error(`HTTP ${novo.status}`);
  const criado = await novo.json();
  return criado.id;
}

/* ═══════════════════════════════════════════════
   MODAL
   ═══════════════════════════════════════════════ */

function openModal(task = null) {
  editingId = task ? task.id : null;

  document.getElementById('modal-title').innerHTML =
    task ? 'Editar <span>Tarefa</span>' : 'Nova <span>Tarefa</span>';

  document.getElementById('f-titulo').value            = task?.titulo     || '';
  document.getElementById('f-descricao').value         = task?.descricao  || '';
  document.getElementById('f-status').value            = task?.status     || 'todo';
  document.getElementById('f-prioridade').value        = task?.prioridade || 'medium';
  document.getElementById('f-responsavel-nome').value  = (task?.responsavel_nome  && task.responsavel_nome  !== 'Sem nome') ? task.responsavel_nome  : '';
  document.getElementById('f-responsavel-email').value = (task?.responsavel_email && task.responsavel_email !== '—')        ? task.responsavel_email : '';

  document.getElementById('modal-overlay').classList.add('open');
  document.getElementById('f-titulo').focus();
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
  editingId = null;
}

function handleOverlayClick(e) {
  if (e.target === document.getElementById('modal-overlay')) closeModal();
}

async function salvarTarefa() {
  const titulo = document.getElementById('f-titulo').value.trim();
  if (!titulo) { toast('O título é obrigatório!', true); return; }

  const nome  = document.getElementById('f-responsavel-nome').value.trim();
  const email = document.getElementById('f-responsavel-email').value.trim();

  const btn = document.getElementById('btn-save');
  btn.disabled = true;
  btn.innerHTML = '<span class="loader"></span>';

  try {
    const responsavel_id = await buscarOuCriarUsuario(nome, email);

    const payload = {
      titulo:         titulo,
      descricao:      document.getElementById('f-descricao').value.trim(),
      status:         document.getElementById('f-status').value,
      prioridade:     document.getElementById('f-prioridade').value,
      responsavel_id: responsavel_id,
    };

    if (editingId) {
      await atualizarTarefa(editingId, payload);
      toast('Tarefa atualizada ✓');
    } else {
      await criarTarefa(payload);
      toast('Tarefa criada ✓');
    }

    await fetchTasks();
    closeModal();
  } catch (e) {
    console.error('[salvarTarefa] Erro:', e.message);
    toast('Erro ao salvar: ' + e.message, true);
  } finally {
    btn.disabled = false;
    btn.textContent = 'Salvar';
  }
}

/* ═══════════════════════════════════════════════
   DELETE
   ═══════════════════════════════════════════════ */

async function confirmarDelete(id) {
  if (!confirm('Excluir esta tarefa?')) return;
  try {
    await deletarTarefa(id);
    tasks = tasks.filter(t => t.id !== id);
    renderTable();
    updateStats();
    toast('Tarefa removida');
  } catch (e) {
    toast('Erro ao excluir: ' + e.message, true);
  }
}

/* ═══════════════════════════════════════════════
   RENDERIZAÇÃO
   ═══════════════════════════════════════════════ */

const statusMap = {
  todo:     ['badge-todo',     'A fazer'],
  progress: ['badge-progress', 'Em andamento'],
  done:     ['badge-done',     'Concluído'],
};
const prioridadeMap = {
  low:    ['badge-low',    'Baixa'],
  medium: ['badge-medium', 'Média'],
  high:   ['badge-high',   'Alta'],
};

function renderTable() {
  const busca   = document.getElementById('search').value.toLowerCase();
  const fStatus = document.getElementById('filter-status').value;
  const fPrio   = document.getElementById('filter-priority').value;

  const filtradas = tasks.filter(t => {
    const matchTexto =
      t.titulo.toLowerCase().includes(busca) ||
      (t.responsavel_nome  || '').toLowerCase().includes(busca) ||
      (t.responsavel_email || '').toLowerCase().includes(busca);
    const matchStatus = !fStatus || t.status     === fStatus;
    const matchPrio   = !fPrio   || t.prioridade === fPrio;
    return matchTexto && matchStatus && matchPrio;
  });

  const tbody = document.getElementById('task-body');

  if (!filtradas.length) {
    tbody.innerHTML = `<tr><td colspan="7"><div class="empty">
      <p>Nenhuma tarefa encontrada.</p>
      <p style="margin-top:6px;font-size:.75rem">Ajuste os filtros ou crie uma nova tarefa.</p>
    </div></td></tr>`;
    return;
  }

  tbody.innerHTML = filtradas.map(t => {
    const [sCls, sLabel] = statusMap[t.status]         || statusMap.todo;
    const [pCls, pLabel] = prioridadeMap[t.prioridade] || prioridadeMap.low;
    const data = t.criado_em
      ? new Date(t.criado_em).toLocaleDateString('pt-BR')
      : '—';

    return `
      <tr>
        <td>
          <div class="task-title">${escHtml(t.titulo)}</div>
          ${t.descricao ? `<div class="task-desc">${escHtml(t.descricao.substring(0,60))}${t.descricao.length > 60 ? '…' : ''}</div>` : ''}
        </td>
        <td style="font-family:var(--mono);font-size:.8rem">${escHtml(t.responsavel_nome || '—')}</td>
        <td style="font-family:var(--mono);font-size:.78rem;color:var(--muted)">${escHtml(t.responsavel_email || '—')}</td>
        <td><span class="badge ${sCls}">${sLabel}</span></td>
        <td><span class="badge ${pCls}">${pLabel}</span></td>
        <td style="font-family:var(--mono);font-size:.78rem;color:var(--muted)">${data}</td>
        <td>
          <div class="actions">
            <button class="btn btn-edit"   title="Editar"  onclick='openModal(${JSON.stringify(t)})'>✎</button>
            <button class="btn btn-danger" title="Excluir" onclick="confirmarDelete(${t.id})">✕</button>
          </div>
        </td>
      </tr>`;
  }).join('');
}

function updateStats() {
  document.getElementById('stat-total').textContent    = tasks.length;
  document.getElementById('stat-progress').textContent = tasks.filter(t => t.status     === 'progress').length;
  document.getElementById('stat-done').textContent     = tasks.filter(t => t.status     === 'done').length;
  document.getElementById('stat-high').textContent     = tasks.filter(t => t.prioridade === 'high').length;
}

/* ═══════════════════════════════════════════════
   UTILIDADES
   ═══════════════════════════════════════════════ */

function escHtml(s) {
  return String(s)
    .replace(/&/g,'&amp;')
    .replace(/</g,'&lt;')
    .replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;');
}

let toastTimer;
function toast(msg, isError = false) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.className = 'toast show' + (isError ? ' error' : '');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3500);
}

/* ─── Inicialização ─── */
document.addEventListener('DOMContentLoaded', fetchTasks);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });