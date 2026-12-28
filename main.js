// ============================================================
// CONFIGURAÇÃO DO CONVITE, WHATSAPP & API
// Edite aqui os dados da debutante, número de WhatsApp e presentes
// ============================================================
const CONFIG = {
  whatsappNumero: '5561991215668',

  apiUrl:
    window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
      ? 'http://127.0.0.1:5000'
      : 'https://nath-15.onrender.com',

  dataEventoUTC: Date.UTC(2027, 0, 30, 22, 0, 0),
  diaEventoBR: '2027-01-30',
};

const CATEGORIAS_LABEL = {
  roupas: 'Roupas',
  eletronicos: 'Eletrônicos',
  livros: 'Livros',
  brinquedos: 'Brinquedos',
  acessorios: 'Acessórios',
};

const PRESENTES = [
  {
    id: 'presente-01',
    nome: 'Calça Jeans Punk',
    categoria: 'roupas',
    imagem: 'img/presentes/calca_estrela.JPG',
    link: 'https://br.shp.ee/E4VotHFV',
    icone: 'roupas',
  },
  {
    id: 'presente-02',
    nome: 'allstar',
    categoria: 'roupas',
    imagem: 'img/presentes/Allstar.JPG',
    link: 'https://www.centauro.com.br/tenis-converse-all-star-ct-as-core-hi-ct0004-unissex-883833.html?cor=01&utm_source=share_by_copying_link&utm_medium=organic&utm_campaign=product&utm_content=cta',
    icone: 'roupas',
  },
  {
    id: 'presente-03',
    nome: 'Calça Jeans Baggy',
    categoria: 'roupas',
    imagem: 'img/presentes/calca_baggy.JPG',
    link: 'https://br.shp.ee/Ln991G3c',
    icone: 'bolsa',
  },
  {
    id: 'presente-04',
    nome: 'Moletom Canguru',
    categoria: 'roupas',
    imagem: 'img/presentes/moletom_canguru.JPG',
    link: 'https://br.shp.ee/p5GUrw8y',
    icone: 'eletronicos',
  },
  {
    id: 'presente-05',
    nome: 'Squish',
    categoria: 'Brinquedos',
    imagem: 'img/presentes/squish_queijo.jpeg',
    link: 'https://br.shp.ee/xuy4wnFq',
    icone: 'camera',
  },
  {
    id: 'presente-06',
    nome: 'Óculos filtro de luz azul',
    categoria: 'acessórios',
    imagem: 'img/presentes/oculos.jpeg',
    link: 'https://br.shp.ee/8xmfXVZB',
    icone: 'luminaria',
  },
  {
    id: 'presente-07',
    nome: 'Colar de Estrelas',
    categoria: 'acessórios',
    imagem: 'img/presentes/colar_estrelas.jpeg',
    link: 'https://br.shp.ee/VccesXsc',
    icone: 'maquiagem',
  },
  {
    id: 'presente-08',
    nome: 'Kit pulseiras de prata',
    categoria: 'acessórios',
    imagem: 'img/presentes/kit_pulseiras.jpeg',
    link: 'https://br.shp.ee/SeGAUpY1',
    icone: 'skincare',
  },
  {
    id: 'presente-09',
    nome: 'Câmera digital',
    categoria: 'eletronicos',
    imagem: 'img/presentes/camera_dig.JPG',
    link: 'https://br.shp.ee/ivmdqndK',
    icone: 'perfume',
  },
  {
    id: 'presente-10',
    nome: 'Camiseta streetwear',
    categoria: 'roupa',
    imagem: 'img/presentes/camiseta_streetwear.jpeg',
    link: 'https://br.shp.ee/jfUVU5rQ',
    icone: 'musica',
  },
  {
    id: 'presente-11',
    nome: 'Kit brinquedos sensoriais 3D',
    categoria: 'brinquedos',
    imagem: 'img/presentes/kit_3d.JPG',
    link: 'https://clicktoysoficial.com/products/kit-top-4-sensoriais-mais-desejados',
    icone: 'fone',
  },
  {
    id: 'presente-12',
    nome: 'Kit livros William Shakespeare',
    categoria: 'livros',
    imagem: 'img/presentes/Box_WS.JPG',
    link: 'https://a.co/d/07JdghLc',
    icone: 'esportes',
  },
  {
    id: 'presente-13',
    nome: 'camiseta manga longa',
    categoria: 'roupas',
    imagem: 'img/presentes/blusa_estilosa.JPG',
    link: 'https://br.shein.com/AttitoonCamisetadeMangaLongacomEstampadeLetras,ListrasePatchworkparaMulheres-p-581829406-cat-1738.html?share_from=null&url_from=GM75284849780&cdn_rsite=ak&ref=www&rep=dir&ret=br',
    icone: 'esportes',
  },
  {
    id: 'presente-14',
    nome: 'Camiseta Hell-Fire',
    categoria: 'roupas',
    imagem: 'img/presentes/Camiseta_hellfire.JPG',
    link: 'https://br.shp.ee/rZbUme39',
    icone: 'joia',
  },
  {
    id: 'presente-15',
    nome: 'Box livros Clássicos Góticos',
    categoria: 'livros',
    imagem: 'img/presentes/box_gotic.jpeg',
    link: 'https://a.co/d/0iZST7BM',
    icone: 'joia',
  },
  {
    id: 'presente-16',
    nome: 'Box livros Contos de fadas Irmãos Grimm',
    categoria: 'livros',
    imagem: 'img/presentes/Box_IG.JPG',
    link: 'https://a.co/d/0aHGm07Y',
    icone: 'joia',
  },
  {
    id: 'presente-17',
    nome: 'Box livros HG Wells',
    categoria: 'livros',
    imagem: 'img/presentes/Box_hg.JPG',
    link: 'https://a.co/d/04feL2KY',
    icone: 'joia',
  },
  {
    id: 'presente-18',
    nome: 'Kit ballet',
    categoria: 'acessorios',
    imagem: 'img/presentes/Kit-ballet.JPG',
    link: 'https://produto.mercadolivre.com.br/MLB-3732214750-kit-completo-ballet-adulto-bale-uniforme-6-pecas-c-bolsa-_JM?attributes=SAP_PEDIR_1_N%C2%BA_A_MAIS_1e459adc_vpp:Mzc=,COLOR_SECONDARY_COLOR:UHJldG8=,SIZE:Mzg=&picker=true',
    icone: 'joia',
  },
  {
    id: 'presente-19',
    nome: 'Kit roupas de boneca',
    categoria: 'brinquedos',
    imagem: 'img/presentes/Kit _roupas_boneca.JPG',
    link: 'https://shopee.com.br/product/432146455/51022732732?d_id=9f22b&uls_trackid=57fmptr1014s&utm_content=2gJnpNu1mTwVmWi1k4BVAvuV28kX',
    icone: 'joia',
  },
  {
    id: 'presente-20',
    nome: 'Kit roupas de boneca',
    categoria: 'brinquedos',
    imagem: 'img/presentes/Kit_roupas_boneca2.JPG',
    link: 'https://shopee.com.br/product/1219022464/45219229434?d_id=9f22b&uls_trackid=57fmptuk003g&utm_content=2gJnpNu1mU8ucAat2aU3kLXUq2tX',
    icone: 'joia',
  },
  {
    id: 'presente-21',
    nome: 'Boneca polly',
    categoria: 'brinquedos',
    imagem: 'img/presentes/boneca_polly.JPG',
    link: 'https://shopee.com.br/product/1808887425/58222723765?d_id=9f22b&uls_trackid=57fmptmv003v&utm_content=2gJnpNu1mTcYq9s2znpsXWgwYx7H',
    icone: 'joia',
  },
  {
    id: 'presente-22',
    nome: 'Fichario',
    categoria: 'acessorios',
    imagem: 'img/presentes/Fichario.JPG',
    link: 'https://www.daclojaonline.com.br/papelaria-criativa-1/ursinho-pooh/5900',
    icone: 'joia',
  },
  {
    id: 'presente-23',
    nome: 'Estojo',
    categoria: 'acessorios',
    imagem: 'img/presentes/estojo.jpeg',
    link: 'https://www.daclojaonline.com.br/papelaria-criativa-1/ursinho-pooh/5915',
    icone: 'joia',
  },
  {
    id: 'presente-24',
    nome: 'Mochila',
    categoria: 'acessorios',
    imagem: 'img/presentes/mochila.jpeg',
    link: 'https://www.gocase.com.br/mochila-fun-clear/p/5590',
    icone: 'joia',
  },
  {
    id: 'presente-25',
    nome: 'Fone de ouvido sem fio',
    categoria: 'eletronicos',
    imagem: 'img/presentes/fone.jpeg',
    link: 'https://www.qcybrasil.com/produtos/qcy-t43/',
    icone: 'joia',
  },
  {
    id: 'presente-26',
    nome: 'kit squish',
    categoria: 'brinquedos',
    imagem: 'img/presentes/kit_squish.jpeg',
    link: 'https://criativae.com.br/products/kit-patinha-squishy-faca-6-squishies-em-casa?view=lp-refer-br-1-squishy&utm_source=facebook&utm_medium=paid&utm_campaign=%7B%7Bcampaign.id%7D%7D&utm_term=%7B%7Badset.id%7D%7D&utm_content=%7B%7Bad.id%7D%7D&utm_id=%7B%7Bcampaign.id%7D%7D&placement=%7B%7Bplacement%7D%7D&site=%7B%7Bsite_source_name%7D%7D&fbclid=PAVERFWAWeWOhleHRuA2FlbQIxMABwZG9mAmZkaWQWUU6iFv9ssuLVegm5ZY-EvJUuzz6l5XNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp6qh_G5HfjD8bdak3US2J9QZcUSrySoO-yRvvAUehbezXeBA5mi38t_jBdL9_aem_CxShPnt1XHy9T1B9mYeHoA',
    icone: 'joia',
  },
  {
    id: 'presente-27',
    nome: 'Blusa manga longa',
    categoria: 'roupas',
    imagem: 'img/presentes/blusa_manga_longa.JPG',
    link: 'https://br.shein.com/IslaSuriyaNovoEstiloMaisVendido,CamisaT-ShirtFemininadeMangaLongacomEstampadeCaveiraeAsasemListrasPretaseCinzas,PerfeitaparaoDiaaDiacomAmigasQuandoSaindoparaaEscola,eVers%C3%A1tilnaPrimaveraenoOutono-p-369648445-cat-1738.html?share_from=null&url_from=GM75284849780&cdn_rsite=ak&ref=www&rep=dir&ret=br',
    icone: 'joia',
  },
  {
    id: 'presente-28',
    nome: 'Moletom spider-gwen',
    categoria: 'roupas',
    imagem: 'img/presentes/moletom_estiloso.JPG',
    link: '',
    icone: 'joia',
  },
  {
    id: 'presente-29',
    nome: 'Conjunto casual',
    categoria: 'roupas',
    imagem: 'img/presentes/conjunto_casu.jpeg',
    link: 'https://m.shein.com/br/product-p-590941958.html?fbclid=PAVERFWAWeWYhleHRuA2FlbQIxMABwZG9mAmZkaWQWUU7ChOwM9Ih8bJSuwCtPs0XRXPDK2XNydGMGYXBwX2lkDzEyNDAyNDU3NDI4NzQxNAABp78tcRM-m1TX-eu7cOFwXvojtH47-Y9GLMRHJU-kmePt8HCvpj9yCzEqP-Ph_aem_PFH7OdYIGlSgPFOHMVsVKw',
    icone: 'joia',
  },
  {
    id: 'presente-30',
    nome: 'kit karate',
    categoria: 'acessorios',
    imagem: 'img/presentes/kit_karate.jpg',
    link: 'https://www.amazon.com.br/dp/B0HM8HX89X?lv=shuf&hvlocphy=1001541&linkCode=df0&hvptwo=&mcid=938261dc77bb3a69bf7ba024c36ff957&hvnetw=g&hvadid=834749768044&language=pt_BR&hvpone=&hvlocint=&hvcampaign=24598509320&hvpos=&hvdev=m&hvdvcmdl=&hvocijid=8124005117633997565-B0HM8HX89X-&hvqmt=&hvexpln=0&tag=googleshopp06-20&hvtargid=pla-2519232979417&hvrand=8124005117633997565&channelId=425&ref_=asc_df_B0HM8HX89X&plpRedirect=mhFallback&th=1&psc=1',
    icone: 'joia',
  },
  {
    id: 'presente-31',
    nome: 'calça estilosa punk',
    categoria: 'roupas',
    imagem: 'img/presentes/calca_punk_est.JPG',
    link: 'https://br.shein.com/1Pe%C3%A7aCal%C3%A7aDenimFemininadePernaLargacomBordadoeAjusteSolto,Cal%C3%A7aDenimCasualConfort%C3%A1veleVers%C3%A1tildeAltaRua(Cinto-Acess%C3%B3riosN%C3%A3oInclu%C3%ADdos)PrimaveraOutono-p-399322455-cat-1934.html?share_from=null&url_from=GM75284849780&cdn_rsite=ak&ref=www&rep=dir&ret=br',
    icone: 'joia',
  },
  {
    id: 'presente-31',
    nome: 'Caixa de joias',
    categoria: 'acessorios',
    imagem: 'img/presentes/joalheira.webp',
    link: 'https://shopee.com.br/product/1603092174/58217918352?exp_group=rollout&gads_t_sig=gqRjZGVrxHCFomtpsTE0MjUxOnRzc19zZGtfa2V5omt20QACpGFsZ2_SAAAAZKNkZWvAomN0xEAAAAAM31JqtUoXAQ6t661YDwbEuEXxXXs0wOWI8zgVC6SnOgWZ6_nwozyqAcOpVBQS7VhSs0jUQRTWFahOt3GxqmNpcGhlcnRleHTEmQAAAAw9822LBIhuaovnN99IPMy22eA6bnbaouEDeNBoCSsD7HAIZTmIus_4QHXAd36tAdnF6EVpi-n8SAJB1EtV3oxNOzsJNUK0ac6qwz70Y61NUeCgL_vgCZIwVqzt0RE1H7ZeqoKz9cbKry3UqHWzUnOZIhQNBrA2GmmxRypWwgzdHGoAXNUknihI8w8T56jo8tzmpOFiBA&mmp_pid=an_18321130513&share_channel_code=1&uls_trackid=57fmu7lr004s&utm_campaign=id_9c1mv0kDHqn&utm_content=----&utm_medium=affiliates&utm_source=an_18321130513&utm_term=g39gvvsd1ris',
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
          ${
            item.imagem
              ? `<img src="${escapeHtml(item.imagem)}" alt="${escapeHtml(item.nome)}" loading="lazy">`
              : svgIconePresente(item.icone)
          }
        </div>
        <div class="card-content">
          <h3>${escapeHtml(item.nome)}</h3>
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
