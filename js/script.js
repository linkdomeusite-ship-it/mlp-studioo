/* =========================================================
   MLP Studio · interações
   - cabeçalho, menu e link ativo
   - hero que sai de cena ao rolar
   - vitrine fixa dos trabalhos (telas que rolam com a página)
   - painel de projetos (tabela / galeria que desliza no celular)
   - busca rápida e orçamento em 3 etapas (abrem o WhatsApp)
   - frase do Sobre que acende palavra por palavra
   - brilho que segue o cursor e entrada progressiva
   ========================================================= */
(() => {
  'use strict';

  const NUMERO_WHATSAPP = '5512992294740';
  const reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const temMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const telaGrande = window.matchMedia('(min-width: 992px)');
  // A vitrine fixa precisa de largura e de altura (notebook baixo ou celular deitado não fixam)
  const telaVitrine = window.matchMedia('(min-width: 992px) and (min-height: 600px)');
  const limitar = (v, min, max) => Math.min(max, Math.max(min, v));

  /* ---------- WhatsApp ---------- */
  const linkWhatsApp = (texto) => `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(texto)}`;
  const abrirWhatsApp = (texto) => {
    const url = linkWhatsApp(texto);
    let janela = null;
    try { janela = window.open(url, '_blank'); } catch (erro) { janela = null; }
    if (janela) janela.opener = null;
    else if (window.self === window.top) window.location.href = url;
    return url;
  };

  /* ---------- Ano no rodapé ---------- */
  const ano = document.getElementById('ano');
  if (ano) ano.textContent = String(new Date().getFullYear());

  /* ---------- Menu do celular ---------- */
  const menu = document.getElementById('menu');
  const botaoMenu = document.querySelector('.topo__menu');
  if (menu && botaoMenu) {
    menu.addEventListener('show.bs.collapse', () => botaoMenu.setAttribute('aria-label', 'Fechar menu'));
    menu.addEventListener('hide.bs.collapse', () => botaoMenu.setAttribute('aria-label', 'Abrir menu'));
    menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      if (window.bootstrap && menu.classList.contains('show')) {
        window.bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
      }
    }));
  }

  /* ---------- Link ativo no menu ---------- */
  const linksMenu = [...document.querySelectorAll('.topo__links a[href^="#"]')];
  if ('IntersectionObserver' in window && linksMenu.length) {
    const observaSecao = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        const id = '#' + entrada.target.id;
        linksMenu.forEach((link) => link.classList.toggle('is-atual', link.getAttribute('href') === id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    linksMenu.forEach((link) => {
      const secao = document.querySelector(link.getAttribute('href'));
      if (secao) observaSecao.observe(secao);
    });
  }

  /* ---------- Busca rápida (hero) ---------- */
  const busca = document.getElementById('busca');
  if (busca) {
    busca.addEventListener('submit', (evento) => {
      evento.preventDefault();
      const servico = busca.servico.value;
      const segmento = busca.segmento.value;
      const cidade = busca.cidade.value.trim();
      const linhas = ['Olá, Mariana! Vim pelo site da MLP Studio e quero um orçamento.'];
      if (servico || segmento || cidade) linhas.push('');
      if (servico) linhas.push(`• Serviço: ${servico}`);
      if (segmento) linhas.push(`• Segmento: ${segmento}`);
      if (cidade) linhas.push(`• Cidade: ${cidade}`);
      const url = abrirWhatsApp(linhas.join('\n'));
      const nota = document.querySelector('.busca__nota');
      if (nota) {
        const link = document.createElement('a');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener';
        link.textContent = 'Abrir no WhatsApp';
        nota.textContent = 'Mensagem pronta. Se o WhatsApp não abriu, toque aqui: ';
        nota.appendChild(link);
      }
    });
  }

  /* ---------- Galeria em trilho (celular e tablet) ---------- */
  const trilhos = [...document.querySelectorAll('[data-trilho]')].map((trilho) => {
    const lista = trilho.querySelector('.galeria');
    const ant = trilho.querySelector('.trilho__seta--ant');
    const prox = trilho.querySelector('.trilho__seta--prox');
    if (!lista || !ant || !prox) return () => {};
    const atualizar = () => {
      const max = lista.scrollWidth - lista.clientWidth;
      const rola = max > 4 && getComputedStyle(lista).overflowX !== 'visible';
      const focoAnt = document.activeElement === ant;
      const focoProx = document.activeElement === prox;
      ant.hidden = !rola || lista.scrollLeft < 4;
      prox.hidden = !rola || lista.scrollLeft > max - 4;
      // se a seta com foco sumiu (chegou ao fim), o foco passa para a outra
      if (focoAnt && ant.hidden && !prox.hidden) prox.focus();
      if (focoProx && prox.hidden && !ant.hidden) ant.focus();
    };
    const andar = (direcao) => {
      const cartao = lista.querySelector('.cartao');
      const vao = parseFloat(getComputedStyle(lista).columnGap) || 0;
      const passo = cartao ? cartao.getBoundingClientRect().width + vao : lista.clientWidth * 0.8;
      lista.scrollBy({ left: direcao * passo, behavior: reduzMovimento ? 'auto' : 'smooth' });
    };
    ant.addEventListener('click', () => andar(-1));
    prox.addEventListener('click', () => andar(1));
    lista.addEventListener('scroll', atualizar, { passive: true });
    window.addEventListener('resize', atualizar, { passive: true });
    atualizar();
    return atualizar;
  });

  /* ---------- Painel: tabela / galeria ---------- */
  const abas = [...document.querySelectorAll('.banco__aba')];
  const selecionarAba = (aba, focar) => {
    abas.forEach((outra) => {
      const ativa = outra === aba;
      outra.setAttribute('aria-selected', String(ativa));
      outra.tabIndex = ativa ? 0 : -1;
      const painel = document.getElementById(outra.getAttribute('aria-controls'));
      if (painel) painel.hidden = !ativa;
    });
    trilhos.forEach((atualizar) => atualizar());
    if (focar) aba.focus();
  };
  abas.forEach((aba, i) => {
    aba.addEventListener('click', () => selecionarAba(aba, false));
    aba.addEventListener('keydown', (evento) => {
      let alvo = null;
      if (evento.key === 'ArrowRight') alvo = abas[(i + 1) % abas.length];
      if (evento.key === 'ArrowLeft') alvo = abas[(i - 1 + abas.length) % abas.length];
      if (evento.key === 'Home') alvo = abas[0];
      if (evento.key === 'End') alvo = abas[abas.length - 1];
      if (alvo) { evento.preventDefault(); selecionarAba(alvo, true); }
    });
  });

  /* ---------- Orçamento em 3 etapas ---------- */
  const form = document.getElementById('passos');
  if (form) {
    const passos = [...form.querySelectorAll('[data-passo]')];
    const continuar = document.getElementById('passos-continuar');
    const voltar = document.getElementById('passos-voltar');
    const barra = document.getElementById('passos-barra');
    const contagem = document.getElementById('passos-contagem');
    const linkFinal = document.getElementById('passos-link');
    const recomecar = document.getElementById('passos-recomecar');
    const acoes = form.querySelector('.passos__acoes');
    let atual = 1;

    const valor = (nome) => {
      const campo = form.querySelector(`input[name="${nome}"]:checked`);
      return campo ? campo.value : '';
    };
    const marcados = (nome) => [...form.querySelectorAll(`input[name="${nome}"]:checked`)].map((c) => c.value);
    const valido = (n) => {
      if (n === 1) return Boolean(valor('servico'));
      if (n === 2) return Boolean(valor('segmento'));
      if (n === 3) return marcados('materiais').length > 0;
      return true;
    };
    const atualizarBarra = () => {
      const feito = atual >= 4 ? 3 : (atual - 1) + (valido(atual) ? 1 : 0);
      barra.style.setProperty('--p', String(Math.max(feito / 3, 0.04)));
      continuar.disabled = !valido(atual);
    };
    const mostrar = (n, focar) => {
      atual = n;
      passos.forEach((passo) => {
        const ativo = Number(passo.dataset.passo) === n;
        passo.hidden = !ativo;
        passo.classList.toggle('is-entrando', ativo);
      });
      const etapa = Math.min(n, 3);
      barra.setAttribute('aria-valuenow', String(etapa));
      barra.setAttribute('aria-valuetext', n >= 4 ? 'Concluído' : `Etapa ${n} de 3`);
      contagem.textContent = n >= 4 ? 'Pronto' : `${n} de 3`;
      voltar.hidden = n === 1 || n >= 4;
      acoes.hidden = n >= 4;
      continuar.textContent = n === 3 ? 'Abrir no WhatsApp' : 'Continuar';
      atualizarBarra();
      if (focar) {
        const alvo = n >= 4 ? document.getElementById('passo-fim') : passos[n - 1].querySelector('input');
        if (alvo) alvo.focus({ preventScroll: true });
      }
    };
    const montarMensagem = () => {
      const negocio = form.negocio.value.trim();
      const nome = form.nome.value.trim();
      const cidade = form.cidade.value.trim();
      const linhas = [
        'Olá, Mariana! Vim pelo site da MLP Studio e quero um orçamento.',
        '',
        `• Preciso de: ${valor('servico')}`,
        `• Negócio: ${valor('segmento')}${negocio ? ` (${negocio})` : ''}`,
        `• Já tenho: ${marcados('materiais').join(', ')}`
      ];
      if (nome) linhas.push(`• Meu nome: ${nome}`);
      if (cidade) linhas.push(`• Cidade: ${cidade}`);
      return linhas.join('\n');
    };

    form.addEventListener('change', (evento) => {
      const campo = evento.target;
      if (campo.name === 'materiais') {
        const exclusiva = form.querySelector('input[name="materiais"][data-exclusiva]');
        if (campo === exclusiva && campo.checked) {
          form.querySelectorAll('input[name="materiais"]').forEach((c) => { if (c !== exclusiva) c.checked = false; });
        } else if (campo !== exclusiva && campo.checked && exclusiva) {
          exclusiva.checked = false;
        }
      }
      form.querySelectorAll('.opcao').forEach((rotulo) => {
        const entrada = rotulo.querySelector('input');
        rotulo.classList.toggle('is-marcada', Boolean(entrada && entrada.checked));
      });
      atualizarBarra();
    });

    continuar.addEventListener('click', () => {
      if (!valido(atual)) return;
      if (atual < 3) { mostrar(atual + 1, true); return; }
      linkFinal.href = abrirWhatsApp(montarMensagem());
      mostrar(4, true);
    });
    voltar.addEventListener('click', () => { if (atual > 1) mostrar(atual - 1, true); });
    recomecar.addEventListener('click', () => {
      form.reset();
      form.querySelectorAll('.opcao').forEach((rotulo) => rotulo.classList.remove('is-marcada'));
      mostrar(1, true);
    });
    form.addEventListener('submit', (evento) => { evento.preventDefault(); continuar.click(); });
    form.addEventListener('keydown', (evento) => {
      if (evento.key === 'Enter' && evento.target.matches('input[type="text"]')) {
        evento.preventDefault();
        if (!continuar.disabled) continuar.click();
      }
    });
    mostrar(1, false);
  }

  /* ---------- Brilho que segue o cursor ---------- */
  if (temMouse && !reduzMovimento) {
    document.querySelectorAll('[data-brilho]').forEach((el) => {
      el.classList.add('tem-brilho');
      el.addEventListener('pointermove', (evento) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${evento.clientX - r.left}px`);
        el.style.setProperty('--my', `${evento.clientY - r.top}px`);
      });
      el.addEventListener('pointerleave', () => {
        el.style.removeProperty('--mx');
        el.style.removeProperty('--my');
      });
    });
  }

  /* ---------- Entrada progressiva ---------- */
  if (!reduzMovimento && 'IntersectionObserver' in window) {
    const seletores = [
      '.trabalhos__cabeca > *', '.painel__cabeca > div > *', '.painel__intro', '.banco',
      '.servicos__cabeca > *', '.servico', '.processo .rotulo', '.processo .titulo', '.etapa',
      '.sobre__foto', '.sobre__texto > :not(.acende)', '.orcamento__intro > *', '.passos',
      '.duvidas__grade > div > *', '.faq', '.final__grade > *', '.rodape__marca'
    ];
    const revelaveis = document.querySelectorAll(seletores.join(','));
    const observaRevela = new IntersectionObserver((entradas) => {
      entradas.forEach((entrada) => {
        if (!entrada.isIntersecting) return;
        entrada.target.classList.add('is-visivel');
        observaRevela.unobserve(entrada.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
    revelaveis.forEach((el) => {
      const irmaos = el.parentElement ? [...el.parentElement.children] : [];
      el.style.transitionDelay = `${(irmaos.indexOf(el) % 5) * 70}ms`;
      el.classList.add('revela');
      observaRevela.observe(el);
    });
  }

  /* ---------- Frase que acende palavra por palavra ---------- */
  const acende = document.getElementById('acende');
  let palavras = [];
  if (acende && !reduzMovimento) {
    const texto = acende.textContent.trim().split(/\s+/);
    acende.textContent = '';
    texto.forEach((p, i) => {
      const span = document.createElement('span');
      span.className = 'palavra';
      span.textContent = p;
      acende.appendChild(span);
      if (i < texto.length - 1) acende.appendChild(document.createTextNode(' '));
    });
    palavras = [...acende.querySelectorAll('.palavra')];
  }
  const acender = () => {
    if (!palavras.length) return;
    const r = acende.getBoundingClientRect();
    const inicio = window.innerHeight * 0.88;
    const fim = window.innerHeight * 0.4;
    const progresso = limitar((inicio - r.top) / (inicio - fim + r.height * 0.4), 0, 1);
    const quantas = Math.round(progresso * palavras.length);
    palavras.forEach((p, i) => p.classList.toggle('is-acesa', i < quantas));
  };

  /* ---------- Linha do processo ---------- */
  const etapas = document.getElementById('etapas');
  const preencherEtapas = () => {
    if (!etapas) return;
    if (reduzMovimento) { etapas.style.setProperty('--progresso', '1'); return; }
    const r = etapas.getBoundingClientRect();
    const p = limitar((window.innerHeight * 0.85 - r.top) / (r.height + window.innerHeight * 0.25), 0, 1);
    etapas.style.setProperty('--progresso', p.toFixed(3));
  };

  /* ---------- Hero sai de cena ao rolar (computador) ---------- */
  const hero = document.querySelector('.hero');
  const heroConteudo = hero && hero.querySelector('.hero__conteudo');
  const heroVisual = hero && hero.querySelector('.hero__visual');
  const heroSai = () => {
    if (!hero || reduzMovimento) return;
    if (!telaGrande.matches) {
      heroConteudo.style.transform = ''; heroConteudo.style.opacity = '';
      heroVisual.style.transform = ''; heroVisual.style.opacity = '';
      return;
    }
    const p = limitar(window.scrollY / (hero.offsetHeight * 0.85), 0, 1);
    if (p >= 1 && heroConteudo.style.opacity === '0.1') return;
    heroConteudo.style.transform = `translate3d(0, ${(-p * 56).toFixed(1)}px, 0) scale(${(1 - p * 0.035).toFixed(4)})`;
    heroConteudo.style.opacity = (1 - p * 0.9).toFixed(3);
    heroVisual.style.transform = `translate3d(0, ${(p * 80).toFixed(1)}px, 0) scale(${(1 - p * 0.06).toFixed(4)})`;
    heroVisual.style.opacity = (1 - p * 0.85).toFixed(3);
  };

  /* ---------- Vitrine fixa dos trabalhos ---------- */
  const vitrine = document.getElementById('vitrine');
  const projetos = vitrine ? [...vitrine.querySelectorAll('.projeto')] : [];
  const cenas = vitrine ? [...vitrine.querySelectorAll('.cena')] : [];
  const temas = projetos.map((p) => `tema-${p.dataset.projeto}`);
  const palcoNum = document.getElementById('palco-num');
  const palcoTrilho = document.querySelector('.palco__trilho');
  let vitrineFixa = false;
  let projetoAtivo = -1;

  const atualizarVitrine = () => {
    if (!vitrineFixa) return;
    const meio = window.innerHeight / 2;
    let indice = 0;
    projetos.forEach((p, i) => { if (p.getBoundingClientRect().top <= meio) indice = i; });
    if (indice !== projetoAtivo) {
      projetoAtivo = indice;
      vitrine.classList.remove(...temas);
      vitrine.classList.add(temas[indice]);
      projetos.forEach((p, i) => p.classList.toggle('is-ativo', i === indice));
      cenas.forEach((c) => c.classList.toggle('is-ativa', c.dataset.cena === projetos[indice].dataset.projeto));
      if (palcoNum) palcoNum.textContent = String(indice + 1).padStart(2, '0');
    }
    const r = projetos[indice].getBoundingClientRect();
    const progresso = limitar((meio - r.top) / r.height, 0, 1);
    const rolagem = limitar((progresso - 0.08) / 0.84, 0, 1);
    const cena = cenas.find((c) => c.classList.contains('is-ativa'));
    if (cena) {
      cena.querySelectorAll('.rolante').forEach((img) => {
        const tela = img.parentElement;
        const sobra = img.offsetHeight - tela.clientHeight;
        img.style.setProperty('--y', sobra > 0 ? `${(-rolagem * sobra).toFixed(1)}px` : '0px');
      });
    }
    if (palcoTrilho) {
      const vr = vitrine.getBoundingClientRect();
      palcoTrilho.style.setProperty('--progresso', limitar((meio - vr.top) / vr.height, 0, 1).toFixed(3));
    }
  };

  const configurarVitrine = () => {
    if (!vitrine) return;
    const deveFixar = telaVitrine.matches && !reduzMovimento;
    if (deveFixar === vitrineFixa) return;
    vitrineFixa = deveFixar;
    vitrine.classList.toggle('is-fixa', vitrineFixa);
    projetos.forEach((p, i) => p.classList.toggle(temas[i], !vitrineFixa));
    if (!vitrineFixa) {
      vitrine.classList.remove(...temas);
      projetos.forEach((p) => p.classList.remove('is-ativo'));
      projetoAtivo = -1;
    }
    atualizarVitrine();
  };
  vitrine && vitrine.querySelectorAll('.rolante').forEach((img) => img.addEventListener('load', () => atualizarVitrine()));

  /* ---------- Botão flutuante some perto da chamada final ---------- */
  const flutuanteEl = document.querySelector('.flutuante');
  const finalEl = document.querySelector('.final');
  if (flutuanteEl && finalEl && 'IntersectionObserver' in window) {
    new IntersectionObserver((entradas) => {
      flutuanteEl.classList.toggle('is-escondido', entradas[0].isIntersecting || entradas[0].boundingClientRect.top < 0);
    }).observe(finalEl);
  }

  /* ---------- Rolagem ---------- */
  const topo = document.getElementById('topo');
  const flutuante = document.querySelector('.flutuante');
  let agendado = false;
  const quadro = () => {
    agendado = false;
    const y = window.scrollY;
    if (topo) topo.classList.toggle('is-rolado', y > 8);
    if (flutuante) flutuante.classList.toggle('is-visivel', y > window.innerHeight * 0.6);
    heroSai();
    atualizarVitrine();
    acender();
    preencherEtapas();
  };
  window.addEventListener('scroll', () => {
    if (!agendado) { agendado = true; window.requestAnimationFrame(quadro); }
  }, { passive: true });
  window.addEventListener('resize', () => { configurarVitrine(); quadro(); }, { passive: true });

  configurarVitrine();
  quadro();
})();
