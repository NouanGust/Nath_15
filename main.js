// ============================================================
// CONFIGURAÇÃO DO CONVITE, WHATSAPP & API
// Edite aqui os dados da debutante, número de WhatsApp e presentes
// ============================================================
const CONFIG = {
  // Número do WhatsApp para receber as confirmações (somente dígitos: DDI + DDD + número)
  whatsappNumero: '5561999999999',

  // Em produção (Netlify/Vercel), troque pela URL do seu backend no Render:
  // Ex.: 'https://presentes-15anos-backend.onrender.com'
  apiUrl:
    window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
      ? 'http://127.0.0.1:5000'
      : 'https://presentes-casamento-backend.onrender.com',

  // Data alvo da festa (UTC). 30/01/2027 às 19h00 (horário de Brasília, UTC-3 => 22:00 UTC)
  dataEventoUTC: Date.UTC(2027, 0, 30, 22, 0, 0),
  diaEventoBR: '2027-01-30',
};

const CATEGORIAS_LABEL = {
  roupas: 'Roupas',
  eletronicos: 'Eletrônicos',
  maquiagem: 'Maquiagem',
  musica: 'Música',
  esportes: 'Esportes',
};

// Lista de presentes da Nathália (mantenha ou atualize os nomes, categorias e links)
const PRESENTES = [
  {
    id: 'presente-01',
    nome: 'Presente 01',
    categoria: 'roupas',
    descricao: 'Clique em "Ir para a loja" para conferir este item e depois volte aqui para confirmar.',
    link: 'https://br.shp.ee/E4VotHFV',
    icone: 'roupas',
  },
  {
    id: 'presente-02',
    nome: 'Presente 02',
    categoria: 'roupas',
    descricao: 'Clique em "Ir para a loja" para conferir este item e depois volte aqui para confirmar.',
    link: 'https://br.shp.ee/adiLSBdf',
    icone: 'roupas',
  },
  {
    id: 'presente-03',
    nome: 'Presente 03',
    categoria: 'roupas',
    descricao: 'Clique em "Ir para a loja" para conferir este item e depois volte aqui para confirmar.',
    link: 'https://br.shp.ee/Ln991G3c',
    icone: 'bolsa',
  },
  {
    id: 'presente-04',
    nome: 'Presente 04',
    categoria: 'eletronicos',
    descricao: 'Clique em "Ir para a loja" para conferir este item e depois volte aqui para confirmar.',
    link: 'https://br.shp.ee/p5GUrw8y',
    icone: 'eletronicos',
  },
  {
    id: 'presente-05',
    nome: 'Presente 05',
    categoria: 'eletronicos',
    descricao: 'Clique em "Ir para a loja" para conferir este item e depois volte aqui para confirmar.',
    link: 'https://br.shp.ee/xuy4wnFq',
    icone: 'camera',
  },
  {
    id: 'presente-06',
    nome: 'Presente 06',
    categoria: 'eletronicos',
    descricao: 'Clique em "Ir para a loja" para conferir este item e depois volte aqui para confirmar.',
    link: 'https://br.shp.ee/8xmfXVZB',
    icone: 'luminaria',
  },
  {
    id: 'presente-07',
    nome: 'Presente 07',
    categoria: 'maquiagem',
    descricao: 'Clique em "Ir para a loja" para conferir este item e depois volte aqui para confirmar.',
    link: 'https://br.shp.ee/VccesXsc',
    icone: 'maquiagem',
  },
  {
    id: 'presente-08',
    nome: 'Presente 08',
    categoria: 'maquiagem',
    descricao: 'Clique em "Ir para a loja" para conferir este item e depois volte aqui para confirmar.',
    link: 'https://br.shp.ee/SeGAUpY1',
    icone: 'skincare',
  },
  {
    id: 'presente-09',
    nome: 'Presente 09',
    categoria: 'maquiagem',
    descricao: 'Clique em "Ir para a loja" para conferir este item e depois volte aqui para confirmar.',
    link: 'https://br.shp.ee/ivmdqndK',
    icone: 'perfume',
  },
  {
    id: 'presente-10',
    nome: 'Presente 10',
    categoria: 'musica',
    descricao: 'Clique em "Ir para a loja" para conferir este item e depois volte aqui para confirmar.',
    link: 'https://br.shp.ee/jfUVU5rQ',
    icone: 'musica',
  },
  {
    id: 'presente-11',
    nome: 'Presente 11',
    categoria: 'musica',
    descricao: 'Clique em "Ir para a loja" para conferir este item e depois volte aqui para confirmar.',
    link: 'https://br.shp.ee/BTdRjV1H',
    icone: 'fone',
  },
  {
    id: 'presente-12',
    nome: 'Presente 12',
    categoria: 'esportes',
    descricao: 'Clique em "Ir para a loja" para conferir este item e depois volte aqui para confirmar.',
    link: 'https://br.shp.ee/8knJ9yiq',
    icone: 'esportes',
  },
  {
    id: 'presente-13',
    nome: 'Presente 13',
    categoria: 'esportes',
    descricao: 'Clique em "Ir para a loja" para conferir este item e depois volte aqui para confirmar.',
    link: 'https://br.shp.ee/MMqHhCS6',
    icone: 'esportes',
  },
  {
    id: 'presente-14',
    nome: 'Presente 14',
    categoria: 'roupas',
    descricao: 'Clique em "Ir para a loja" para conferir este item e depois volte aqui para confirmar.',
    link: 'https://br.shp.ee/rZbUme39',
    icone: 'joia',
  },
];

function escapeHtml(texto) {
  return String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function svgIconePresente(tipo) {
  const icons = {
    presente:
      '<svg viewBox="0 0 64 64" width="66" height="66" fill="none" stroke="#fff5e9" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="12" y="26" width="40" height="26" rx="4"/><path d="M10 26h44v-7a3 3 0 0 0-3-3H13a3 3 0 0 0-3 3v7z"/><path d="M32 16v36"/><path d="M32 16c-3-6-9-8-12-5s1 6 12 5z"/><path d="M32 16c3-6 9-8 12-5s-1 6-12 5z"/></svg>',
    roupas:
      '<svg viewBox="0 0 64 64" width="66" height="66" fill="none" stroke="#fff5e9" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 14l10 6 10-6 10 8-7 8-5-3v23H24V27l-5 3-7-8 10-8z"/></svg>',
    bolsa:
      '<svg viewBox="0 0 64 64" width="66" height="66" fill="none" stroke="#fff5e9" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 24v-4a10 10 0 0 1 20 0v4"/><rect x="14" y="24" width="36" height="26" rx="5"/><path d="M14 33h36"/></svg>',
    eletronicos:
      '<svg viewBox="0 0 64 64" width="66" height="66" fill="none" stroke="#fff5e9" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="12" y="16" width="40" height="26" rx="4"/><path d="M22 48h20M32 42v6"/></svg>',
    camera:
      '<svg viewBox="0 0 64 64" width="66" height="66" fill="none" stroke="#fff5e9" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="18" width="44" height="32" rx="6"/><path d="M22 18l3-6h14l3 6"/><circle cx="32" cy="34" r="9"/><circle cx="45" cy="25" r="2"/></svg>',
    luminaria:
      '<svg viewBox="0 0 64 64" width="66" height="66" fill="none" stroke="#fff5e9" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="28" r="14"/><path d="M24 44h16M27 50h10"/><path d="M32 10v2M14 28h-2M52 28h-2"/></svg>',
    maquiagem:
      '<svg viewBox="0 0 64 64" width="66" height="66" fill="none" stroke="#fff5e9" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="24" y="30" width="16" height="22" rx="3"/><path d="M26 30V18l12-6v18"/><path d="M20 52h24"/></svg>',
    perfume:
      '<svg viewBox="0 0 64 64" width="66" height="66" fill="none" stroke="#fff5e9" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="25" y="10" width="14" height="7" rx="2"/><path d="M28 17v5h8v-5"/><rect x="18" y="22" width="28" height="30" rx="8"/><circle cx="32" cy="37" r="6"/></svg>',
    skincare:
      '<svg viewBox="0 0 64 64" width="66" height="66" fill="none" stroke="#fff5e9" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="16" y="24" width="14" height="28" rx="3"/><path d="M20 24v-6h6v6"/><rect x="35" y="32" width="14" height="20" rx="4"/><path d="M38 32v-4h8v4"/></svg>',
    musica:
      '<svg viewBox="0 0 64 64" width="66" height="66" fill="none" stroke="#fff5e9" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M26 44V18l24-6v26"/><circle cx="20" cy="44" r="6"/><circle cx="44" cy="38" r="6"/></svg>',
    fone:
      '<svg viewBox="0 0 64 64" width="66" height="66" fill="none" stroke="#fff5e9" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 35a18 18 0 0 1 36 0"/><rect x="12" y="34" width="8" height="16" rx="4"/><rect x="44" y="34" width="8" height="16" rx="4"/></svg>',
    esportes:
      '<svg viewBox="0 0 64 64" width="66" height="66" fill="none" stroke="#fff5e9" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="32" r="20"/><path d="M14 26c10 2 18 8 24 20"/><path d="M19 48c8-12 18-18 32-18"/><path d="M24 14c2 10 8 20 22 28"/></svg>',
    joia:
      '<svg viewBox="0 0 64 64" width="66" height="66" fill="none" stroke="#fff5e9" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 14c4 14 10 22 16 22s12-8 16-22"/><polygon points="32,36 39,45 32,54 25,45"/></svg>',
  };
  return icons[tipo] || icons.presente;
}

document.addEventListener('DOMContentLoaded', () => {
  const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ============================================================
  // 1. TELA DE ABERTURA INTERATIVA (apenas na página index.html)
  // ============================================================
  const abertura = document.getElementById('abertura');
  if (abertura) {
    let introTimer;
    function seguir() {
      clearTimeout(introTimer);
      document.body.classList.add('pronto');
      document.documentElement.classList.remove('intro');
      setTimeout(() => abertura.remove(), 1100);
    }

    introTimer = setTimeout(seguir, reduz ? 900 : 3400);
    abertura.addEventListener('click', seguir);
    abertura.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        seguir();
      }
    });
  } else {
    document.body.classList.add('pronto');
    document.documentElement.classList.remove('intro');
  }

  // ============================================================
  // 2. PÉTALAS E BRILHOS NO HERO (index.html)
  // ============================================================
  const petalasEl = document.getElementById('petalas');
  if (petalasEl && !reduz) {
    const cel = window.matchMedia('(max-width:700px)').matches;
    const total = cel ? 18 : 26;
    const petalasSvg = [
      '<svg viewBox="0 0 24 24" fill="#eaa4ab"><path d="M12 2C7 7 5 13 12 22c7-9 5-15 0-20z"/></svg>',
      '<svg viewBox="0 0 24 24" fill="#fed7c4"><path d="M12 3c-4 5-6 11 0 18 6-7 4-13 0-18z"/></svg>',
      '<svg viewBox="0 0 24 24" fill="#e2ad36"><path d="M12 3c-4 5-6 11 0 18 6-7 4-13 0-18z"/></svg>',
    ];

    let html = '';
    for (let i = 0; i < total; i++) {
      const ehVagalume = i % 3 === 0;
      const dur = (ehVagalume ? 12 : 16) + Math.random() * 14;
      const delay = -Math.random() * dur;
      const x = (i / total) * 100 + Math.random() * 3;
      const drift = (Math.random() - 0.5) * 24;
      const size = ehVagalume
        ? 0.45 + Math.random() * 0.45
        : (cel ? 2.1 + Math.random() * 1.4 : 1.3 + Math.random() * 1.1);
      const op = (0.6 + Math.random() * 0.35).toFixed(2);
      const sw = (10 + Math.random() * 16).toFixed(0);
      const r0 = (Math.random() * 360).toFixed(0);
      const gd = (5 + Math.random() * 5).toFixed(1);
      const inner = ehVagalume ? '' : petalasSvg[i % petalasSvg.length];

      html += `<span class="petala ${ehVagalume ? 'vagalume' : ''}" style="--x:${x.toFixed(2)}%;--dur:${dur.toFixed(1)}s;--delay:${delay.toFixed(1)}s;--drift:${drift.toFixed(1)}vw"><i style="--s:${size.toFixed(2)}vmax;--op:${op};--sw:${sw}px;--r0:${r0}deg;--gd:${gd}s">${inner}</i></span>`;
    }
    petalasEl.innerHTML = html;
  }

  // ============================================================
  // 3. CONTAGEM REGRESSIVA (index.html)
  // ============================================================
  const boxContagem = document.getElementById('contagem');
  if (boxContagem) {
    const diaBR = (t) => new Date(t - 3 * 3600e3).toISOString().slice(0, 10);
    const pad = (n) => String(n).padStart(2, '0');

    function atualizarContagem() {
      const agora = Date.now();
      if (diaBR(agora) === CONFIG.diaEventoBR) {
        boxContagem.className = 'contagem fim';
        boxContagem.textContent = 'Hoje é o grande dia!';
        return;
      }
      if (agora > CONFIG.dataEventoUTC) {
        boxContagem.className = 'contagem fim';
        boxContagem.textContent = 'Obrigado por celebrar conosco!';
        return;
      }
      const s = Math.floor((CONFIG.dataEventoUTC - agora) / 1000);
      const d = Math.floor(s / 86400);
      const h = Math.floor((s % 86400) / 3600);
      const m = Math.floor((s % 3600) / 60);
      boxContagem.innerHTML = [
        [d, d === 1 ? 'dia' : 'dias'],
        [pad(h), h === 1 ? 'hora' : 'horas'],
        [pad(m), 'min'],
      ]
        .map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`)
        .join('');
    }

    atualizarContagem();
    setInterval(atualizarContagem, 20000);
  }

  // ============================================================
  // 4. FORMULÁRIO DE CONFIRMAÇÃO DE PRESENÇA (RSVP - index.html)
  // ============================================================
  const formRsvp = document.getElementById('form-rsvp');
  if (formRsvp) {
    const inputPrincipal = document.getElementById('nome-principal');
    const inputFamiliar = document.getElementById('nome-familiar');
    const btnAddFamiliar = document.getElementById('btn-add-familiar');
    const listaFamilia = document.getElementById('familia-lista');
    const resumoTotal = document.getElementById('resumo-total');
    const rsvpErro = document.getElementById('rsvp-erro');
    const rsvpSucesso = document.getElementById('rsvp-sucesso');

    const familiares = [];

    function mostrarErro(msg) {
      if (!rsvpErro) return;
      rsvpErro.textContent = msg;
      rsvpErro.classList.add('visivel');
    }

    function limparErro() {
      if (!rsvpErro) return;
      rsvpErro.textContent = '';
      rsvpErro.classList.remove('visivel');
    }

    function atualizarResumo() {
      if (!resumoTotal) return;
      const total = 1 + familiares.length;
      resumoTotal.textContent = total === 1 ? '1 pessoa' : `${total} pessoas`;
    }

    function renderizarFamiliares() {
      if (!listaFamilia) return;
      if (familiares.length === 0) {
        listaFamilia.innerHTML = '<li class="familia-vazia">Nenhum familiar adicionado ainda.</li>';
      } else {
        listaFamilia.innerHTML = familiares
          .map(
            (nome, idx) => `
            <li class="familia-item">
              <span>${escapeHtml(nome)}</span>
              <button type="button" class="btn-remover-familiar" data-index="${idx}" aria-label="Remover ${escapeHtml(nome)}">&times;</button>
            </li>
          `
          )
          .join('');
      }
      atualizarResumo();
    }

    function adicionarFamiliar() {
      const nome = (inputFamiliar.value || '').trim();
      if (!nome) {
        mostrarErro('Digite o nome do familiar antes de clicar em adicionar.');
        inputFamiliar.focus();
        return;
      }
      limparErro();
      familiares.push(nome);
      inputFamiliar.value = '';
      inputFamiliar.focus();
      renderizarFamiliares();
    }

    if (btnAddFamiliar) {
      btnAddFamiliar.addEventListener('click', adicionarFamiliar);
    }

    if (inputFamiliar) {
      inputFamiliar.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          adicionarFamiliar();
        }
      });
    }

    if (listaFamilia) {
      listaFamilia.addEventListener('click', (e) => {
        const btnRemover = e.target.closest('.btn-remover-familiar');
        if (!btnRemover) return;
        const idx = Number(btnRemover.dataset.index);
        if (!Number.isNaN(idx)) {
          familiares.splice(idx, 1);
          renderizarFamiliares();
        }
      });
    }

    if (inputPrincipal) {
      inputPrincipal.addEventListener('input', limparErro);
    }

    formRsvp.addEventListener('submit', (e) => {
      e.preventDefault();
      limparErro();
      if (rsvpSucesso) rsvpSucesso.classList.remove('visivel');

      const nomePrincipal = (inputPrincipal.value || '').trim();
      if (!nomePrincipal) {
        mostrarErro('Por favor, informe seu nome completo para confirmar a presença.');
        inputPrincipal.focus();
        return;
      }

      // Caso o convidado tenha digitado um familiar e esquecido de clicar em Adicionar
      const familiarPendente = (inputFamiliar.value || '').trim();
      if (familiarPendente) {
        familiares.push(familiarPendente);
        inputFamiliar.value = '';
        renderizarFamiliares();
      }

      const todosOsNomes = [nomePrincipal, ...familiares];
      const total = todosOsNomes.length;

      const linhas = [
        'Olá! Gostaria de confirmar presença nos *15 anos da Nathália* (30/01/2027 às 19h00).',
        '',
        `*Responsável:* ${nomePrincipal}`,
      ];

      if (familiares.length > 0) {
        linhas.push('');
        linhas.push('*Acompanhantes / Família:*');
        familiares.forEach((f) => linhas.push(`• ${f}`));
      }

      linhas.push('');
      linhas.push(`*Total de pessoas:* ${total}`);

      const mensagem = encodeURIComponent(linhas.join('\n'));
      const urlWhatsapp = `https://wa.me/${CONFIG.whatsappNumero}?text=${mensagem}`;

      if (rsvpSucesso) rsvpSucesso.classList.add('visivel');
      window.open(urlWhatsapp, '_blank', 'noopener,noreferrer');
    });

    renderizarFamiliares();
  }

  // ============================================================
  // 5. LISTA DE PRESENTES & FILTROS (presentes.html)
  // ============================================================
  const grid = document.getElementById('grid-presentes');
  const statusApi = document.getElementById('status-api');

  if (grid) {
    grid.innerHTML = PRESENTES.map(
      (item) => `
      <article class="card" data-id="${escapeHtml(item.id)}" data-nome="${escapeHtml(item.nome)}" data-categoria="${escapeHtml(item.categoria)}">
        <div class="card-media">
          <span class="card-badge">${escapeHtml(CATEGORIAS_LABEL[item.categoria] || item.categoria)}</span>
          ${svgIconePresente(item.icone)}
        </div>
        <div class="card-content">
          <h3>${escapeHtml(item.nome)}</h3>
          <p class="card-desc">${escapeHtml(item.descricao)}</p>
          <div class="card-actions">
            <button type="button" class="btn-presentear" data-link="${escapeHtml(item.link)}">Ir para a loja</button>
            <button type="button" class="btn-confirmar">Já comprei / Confirmar</button>
          </div>
          <div class="msg-confirmado">
            <span>A Nathália agradece!</span>
          </div>
        </div>
      </article>
    `
    ).join('');

    function atualizarContagemDisponiveis() {
      if (!statusApi) return;
      const cards = document.querySelectorAll('.card');
      const total = cards.length;
      const confirmados = document.querySelectorAll('.card.confirmado').length;
      const disponiveis = total - confirmados;
      statusApi.textContent = `${disponiveis} de ${total} disponíveis`;
    }

    let categoriaAtual = 'todos';

    function aplicarFiltroCategoria() {
      const cards = document.querySelectorAll('.card');
      let visiveis = 0;

      cards.forEach((card) => {
        const cat = card.dataset.categoria;
        const mostrar = categoriaAtual === 'todos' || cat === categoriaAtual;
        card.classList.toggle('oculto', !mostrar);
        if (mostrar) visiveis += 1;
      });

      const msgVazioAnterior = grid.querySelector('.grid-vazio');
      if (msgVazioAnterior) msgVazioAnterior.remove();

      if (visiveis === 0) {
        const vazio = document.createElement('div');
        vazio.className = 'grid-vazio';
        vazio.textContent = 'Nenhum presente cadastrado nesta categoria no momento.';
        grid.appendChild(vazio);
      }
    }

    document.querySelectorAll('.filtro-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filtro-btn').forEach((b) => {
          b.classList.remove('ativo');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('ativo');
        btn.setAttribute('aria-selected', 'true');
        categoriaAtual = btn.dataset.categoria || 'todos';
        aplicarFiltroCategoria();
      });
    });

    // Sincronizar estado dos presentes com o backend Flask
    atualizarContagemDisponiveis();
    fetch(`${CONFIG.apiUrl}/presentes`)
      .then((response) => {
        if (!response.ok) throw new Error('Falha na resposta do servidor');
        return response.json();
      })
      .then((data) => {
        data.forEach((presente) => {
          if (presente.confirmado) {
            const card = document.querySelector(`.card[data-id="${presente.id}"]`);
            if (card) card.classList.add('confirmado');
          }
        });
        atualizarContagemDisponiveis();
      })
      .catch((error) => {
        console.warn('Backend indisponível no momento:', error);
        if (statusApi) {
          statusApi.textContent = 'Modo visualização (servidor offline)';
        }
      });

    // Delegação de clique nos cards (Ir para a loja / Confirmar)
    const modalAviso = document.getElementById('modal-aviso');
    const btnIrLoja = document.getElementById('btn-ir-loja');

    grid.addEventListener('click', async (e) => {
      const btnPresentear = e.target.closest('.btn-presentear');
      if (btnPresentear) {
        e.preventDefault();
        const link = btnPresentear.getAttribute('data-link');
        if (modalAviso && btnIrLoja && link) {
          btnIrLoja.href = link;
          modalAviso.classList.add('aberto');
        }
        return;
      }

      const btnConfirmar = e.target.closest('.btn-confirmar');
      if (btnConfirmar) {
        const card = btnConfirmar.closest('.card');
        const presenteId = card.getAttribute('data-id');
        const nomePresente = card.getAttribute('data-nome');
        const textoOriginal = btnConfirmar.innerText;

        btnConfirmar.innerText = 'Confirmando...';
        btnConfirmar.disabled = true;

        try {
          const response = await fetch(`${CONFIG.apiUrl}/presentes/${presenteId}/confirmar`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nome: nomePresente }),
          });

          if (response.ok) {
            card.classList.add('confirmado');
            atualizarContagemDisponiveis();
          } else {
            const erro = await response.json().catch(() => ({}));
            alert(erro.erro || 'Este presente já foi confirmado por outro convidado.');
            if (response.status === 400) {
              card.classList.add('confirmado');
              atualizarContagemDisponiveis();
            } else {
              btnConfirmar.innerText = textoOriginal;
              btnConfirmar.disabled = false;
            }
          }
        } catch (err) {
          alert('Erro de conexão com o servidor. Verifique se o backend está ativo.');
          btnConfirmar.innerText = textoOriginal;
          btnConfirmar.disabled = false;
        }
      }
    });
  }

  // ============================================================
  // 6. GERENCIAMENTO DE MODAIS (ambas as páginas)
  // ============================================================
  const todosModais = Array.from(document.querySelectorAll('.modal'));

  function fecharModais() {
    todosModais.forEach((m) => m.classList.remove('aberto'));
  }

  document.querySelectorAll('.close-modal').forEach((btn) => {
    btn.addEventListener('click', fecharModais);
  });

  const btnAbrirInfo = document.getElementById('btn-info-festa');
  const modalInfo = document.getElementById('modal-info');
  if (btnAbrirInfo && modalInfo) {
    btnAbrirInfo.addEventListener('click', () => modalInfo.classList.add('aberto'));
  }

  const btnModalIrRsvp = document.getElementById('btn-modal-ir-rsvp');
  if (btnModalIrRsvp) {
    btnModalIrRsvp.addEventListener('click', fecharModais);
  }

  const btnIrLoja = document.getElementById('btn-ir-loja');
  if (btnIrLoja) {
    btnIrLoja.addEventListener('click', fecharModais);
  }

  const btnSobreDebutante = document.getElementById('btn-sobre-debutante');
  const modalDebutante = document.getElementById('modal-debutante');
  const btnFecharDebutante = document.getElementById('btn-fechar-debutante');
  if (btnSobreDebutante && modalDebutante) {
    btnSobreDebutante.addEventListener('click', () => modalDebutante.classList.add('aberto'));
  }
  if (btnFecharDebutante) {
    btnFecharDebutante.addEventListener('click', fecharModais);
  }

  window.addEventListener('click', (e) => {
    if (todosModais.includes(e.target)) {
      fecharModais();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') fecharModais();
  });
});
