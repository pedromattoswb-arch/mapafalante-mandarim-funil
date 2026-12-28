/* Mapa Falante Mandarim · Módulo Alfabeto Pinyin (tarefa eKyte 11378702).
   Fica por cima do app, sem mexer no código dele: um cartão na tela inicial abre o módulo.
   Os sons tocam pela mesma voz do app (função mf-tts), a partir dos caracteres chineses. */
(function () {
  'use strict';
  if (window.__mfPinyin) return; window.__mfPinyin = 1;
  var SB = 'https://lsqcwfwccaynowirccly.supabase.co';
  var COR = '#C62828';

  /* ---------- sessão (a mesma que o app guarda) ---------- */
  function sessao() {
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i); if (!/auth/i.test(k)) continue;
        var s = JSON.parse(localStorage.getItem(k) || 'null');
        if (s && s.access_token && s.user) return s;
        if (s && s.currentSession && s.currentSession.access_token) return s.currentSession;
      }
    } catch (e) {}
    return null;
  }
  function uid() { var s = sessao(); return (s && s.user && s.user.id) || 'anon'; }
  function guarda(k, v) { try { localStorage.setItem('mfp:' + uid() + ':' + k, JSON.stringify(v)); } catch (e) {} }
  function le(k, d) { try { var v = JSON.parse(localStorage.getItem('mfp:' + uid() + ':' + k) || 'null'); return v == null ? d : v; } catch (e) { return d; } }

  /* ---------- voz ---------- */
  var audio = new Audio(); audio.preload = 'auto';
  function fala(t) {
    try { audio.pause(); } catch (e) {}
    audio.src = SB + '/functions/v1/mf-tts?l=zh-CN&t=' + encodeURIComponent(t);
    var p = audio.play(); if (p && p.catch) p.catch(function () {});
  }

  /* ---------- conteúdo ---------- */
  var TONS = [
    { n: '1º tom', m: 'ˉ', py: 'mā', hz: '妈', pt: 'mãe', d: 'Alto e reto, como se você segurasse uma nota cantando.', c: '#1565C0' },
    { n: '2º tom', m: 'ˊ', py: 'má', hz: '麻', pt: 'cânhamo', d: 'Sobe, como quando a gente pergunta “hã?”.', c: '#2E7D32' },
    { n: '3º tom', m: 'ˇ', py: 'mǎ', hz: '马', pt: 'cavalo', d: 'Desce e depois sobe, bem grave no meio.', c: '#EF6C00' },
    { n: '4º tom', m: 'ˋ', py: 'mà', hz: '骂', pt: 'xingar', d: 'Desce rápido e firme, como uma ordem: “Já!”.', c: COR }
  ];
  var INICIAIS = [
    ['b', '爸', 'bà', 'pai', 'como um “p” suave, sem soltar ar'],
    ['p', '跑', 'pǎo', 'correr', '“p” com um sopro de ar'],
    ['m', '妈', 'mā', 'mãe', 'como o nosso “m”'],
    ['f', '飞', 'fēi', 'voar', 'como o nosso “f”'],
    ['d', '大', 'dà', 'grande', 'como um “t” suave, sem soltar ar'],
    ['t', '他', 'tā', 'ele', '“t” com um sopro de ar'],
    ['n', '你', 'nǐ', 'você', 'como o nosso “n”'],
    ['l', '来', 'lái', 'vir', 'como o nosso “l”'],
    ['g', '狗', 'gǒu', 'cachorro', 'como um “k” suave, sem soltar ar'],
    ['k', '看', 'kàn', 'olhar', '“k” com um sopro de ar'],
    ['h', '好', 'hǎo', 'bom', 'como o “r” de “rato”, raspado na garganta'],
    ['j', '家', 'jiā', 'casa', 'como um “dj” bem suave'],
    ['q', '七', 'qī', 'sete', 'como um “tch” com sopro de ar'],
    ['x', '谢', 'xiè', 'agradecer', 'como o “x” de “xícara”, sorrindo'],
    ['zh', '中', 'zhōng', 'meio', '“dj” com a ponta da língua dobrada para trás'],
    ['ch', '吃', 'chī', 'comer', '“tch” com a língua dobrada e sopro de ar'],
    ['sh', '是', 'shì', 'ser', 'como o “ch” de “chá”, com a língua dobrada'],
    ['r', '人', 'rén', 'pessoa', 'entre o “j” de “já” e o “r” do inglês'],
    ['z', '在', 'zài', 'estar em', 'como “dz”'],
    ['c', '菜', 'cài', 'comida', 'como “ts” com sopro de ar'],
    ['s', '三', 'sān', 'três', 'como o “s” de “sapo”']
  ];
  var FINAIS_S = [
    ['a', '八', 'bā', 'oito', 'como o nosso “a”'],
    ['o', '我', 'wǒ', 'eu', 'como um “uô”'],
    ['e', '饿', 'è', 'com fome', 'um “â” fechado, lá do fundo da garganta'],
    ['i', '衣', 'yī', 'roupa', 'como o nosso “i”'],
    ['u', '五', 'wǔ', 'cinco', 'como o nosso “u”'],
    ['ü', '鱼', 'yú', 'peixe', 'diga “i” com os lábios em bico']
  ];
  var FINAIS_C = [
    ['ai', '爱', 'ài', 'amar'], ['ei', '给', 'gěi', 'dar'], ['ao', '好', 'hǎo', 'bom'], ['ou', '狗', 'gǒu', 'cachorro'],
    ['an', '三', 'sān', 'três'], ['en', '人', 'rén', 'pessoa'], ['ang', '忙', 'máng', 'ocupado'], ['eng', '冷', 'lěng', 'frio'],
    ['ong', '中', 'zhōng', 'meio'], ['ia', '家', 'jiā', 'casa'], ['ie', '谢', 'xiè', 'agradecer'], ['iu', '六', 'liù', 'seis'],
    ['in', '心', 'xīn', 'coração'], ['ing', '听', 'tīng', 'ouvir'], ['ui', '对', 'duì', 'certo'], ['un', '春', 'chūn', 'primavera'],
    ['üe', '学', 'xué', 'estudar']
  ];
  var QUIZ = [
    [['妈', 'mā'], ['麻', 'má'], ['马', 'mǎ'], ['骂', 'mà']],
    [['八', 'bā'], ['拔', 'bá'], ['把', 'bǎ'], ['爸', 'bà']],
    [['衣', 'yī'], ['姨', 'yí'], ['椅', 'yǐ'], ['意', 'yì']],
    [['汤', 'tāng'], ['糖', 'táng'], ['躺', 'tǎng'], ['烫', 'tàng']]
  ];

  /* ---------- estilo ---------- */
  var css = document.createElement('style');
  css.textContent = [
    '.mfp-sec{margin:22px 0 6px}', '.mfp-h{font:800 22px "Bricolage Grotesque",Figtree,system-ui,sans-serif;color:#1D2340;margin:0 0 12px}',
    '.mfp-card{display:flex;gap:14px;align-items:center;background:#fff;border:1.5px solid #EDE6DA;border-radius:22px;padding:16px;text-align:left;width:100%;cursor:pointer;font:inherit;color:#1D2340;box-shadow:0 2px 0 #EDE6DA}',
    '.mfp-card .ic{flex:none;width:54px;height:54px;border-radius:16px;display:grid;place-items:center;font:800 22px Figtree,system-ui,sans-serif;background:#FDE4E4;color:' + COR + '}',
    '.mfp-card b{display:block;font:800 18px Figtree,system-ui,sans-serif}', '.mfp-card .tx>span{display:block;font:500 15px Figtree,system-ui,sans-serif;color:#5B6283;margin-top:2px;line-height:1.35}',
    '.mfp-tag{display:inline-block;background:' + COR + ';color:#fff;font:800 11px Figtree,sans-serif;letter-spacing:.06em;border-radius:99px;padding:3px 8px;margin-left:6px;vertical-align:2px}',
    '.mfp-ov{position:fixed;inset:0;z-index:9001;background:#FFF6EC;overflow:auto;-webkit-overflow-scrolling:touch;font-family:Figtree,system-ui,sans-serif;color:#1D2340}',
    '.mfp-top{position:sticky;top:0;background:#FFF6EC;display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid #EDE6DA;z-index:2}',
    '.mfp-x{background:#fff;border:1.5px solid #EDE6DA;border-radius:12px;width:44px;height:44px;font:700 20px Figtree,system-ui,sans-serif;color:#1D2340;cursor:pointer}',
    '.mfp-tt{font:800 19px "Bricolage Grotesque",Figtree,system-ui,sans-serif}', '.mfp-in{max-width:560px;margin:0 auto;padding:18px 16px 120px}',
    '.mfp-p{font-size:17px;line-height:1.5;color:#3C4366;margin:0 0 14px}', '.mfp-mini{font-size:15px;color:#5B6283;margin:6px 0 14px;line-height:1.45}',
    '.mfp-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;border:0;border-radius:16px;padding:16px;font:800 17px Figtree,system-ui,sans-serif;cursor:pointer;background:' + COR + ';color:#fff;box-shadow:0 4px 0 rgba(0,0,0,.22);margin:8px 0}',
    '.mfp-btn.wh{background:#fff;color:#1D2340;border:1.5px solid #EDE6DA;box-shadow:0 3px 0 #EDE6DA}',
    '.mfp-list{display:grid;gap:10px}', '.mfp-it{display:flex;justify-content:space-between;align-items:center;gap:10px;background:#fff;border:1.5px solid #EDE6DA;border-radius:16px;padding:14px 16px;cursor:pointer;font:700 17px Figtree,system-ui,sans-serif;color:#1D2340;text-align:left;width:100%}',
    '.mfp-it small{display:block;font:500 15px Figtree,system-ui,sans-serif;color:#5B6283;margin-top:2px}', '.mfp-ck{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#EDE6DA;color:#fff;font-weight:800}', '.mfp-ck.on{background:#1FA36B}',
    '.mfp-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}', '.mfp-grid.g2{grid-template-columns:1fr 1fr}',
    '.mfp-som{background:#fff;border:1.5px solid #EDE6DA;border-radius:18px;padding:12px 8px;text-align:center;cursor:pointer;font:inherit;color:#1D2340;box-shadow:0 2px 0 #EDE6DA}',
    '.mfp-som .l{display:block;font:800 30px "Bricolage Grotesque",Figtree,system-ui,sans-serif;color:' + COR + ';line-height:1.1}',
    '.mfp-som .z{display:block;font:700 24px "Noto Sans SC",system-ui,sans-serif;margin-top:6px}', '.mfp-som .y{display:block;font:700 16px Figtree,system-ui,sans-serif;color:#3C4366}', '.mfp-som .pt{display:block;font:500 14px Figtree,system-ui,sans-serif;color:#5B6283}',
    '.mfp-som.on{border-color:' + COR + ';box-shadow:0 0 0 3px #FDE4E4}',
    '.mfp-dica{background:#FFF1D6;color:#5C3B00;border-radius:16px;padding:14px 16px;font-size:16px;line-height:1.45;margin:12px 0}',
    '.mfp-tom{display:flex;gap:14px;align-items:center;background:#fff;border:1.5px solid #EDE6DA;border-radius:20px;padding:14px;margin:10px 0;cursor:pointer;width:100%;text-align:left;font:inherit;color:#1D2340}',
    '.mfp-tom svg{flex:none}', '.mfp-tom b{display:block;font:800 18px Figtree,system-ui,sans-serif}', '.mfp-tom .py{font:800 26px "Bricolage Grotesque",Figtree,system-ui,sans-serif}', '.mfp-tom .z{font:700 22px "Noto Sans SC",system-ui,sans-serif;margin-left:6px}', '.mfp-tom span.d{display:block;font:500 15px Figtree,system-ui,sans-serif;color:#5B6283;margin-top:2px;line-height:1.35}',
    '.mfp-res{border-radius:16px;padding:14px 16px;margin:10px 0;font-size:16px;line-height:1.45}', '.mfp-res.ok{background:#E3F6EC;color:#0F5B36}', '.mfp-res.no{background:#FFE6E0;color:#8A2410}',
    '.mfp-bar{height:10px;background:#EDE6DA;border-radius:99px;overflow:hidden;margin:10px 0 4px}', '.mfp-bar i{display:block;height:100%;background:' + COR + ';border-radius:99px}',
    '.mfp-op{background:#fff;border:2px solid #EDE6DA;border-radius:16px;padding:14px 8px;font:800 22px Figtree,system-ui,sans-serif;color:#1D2340;cursor:pointer}', '.mfp-op small{display:block;font:600 14px Figtree,system-ui,sans-serif;color:#5B6283}',
    '.mfp-op.certa{border-color:#1FA36B;background:#E3F6EC}', '.mfp-op.errada{border-color:#D84315;background:#FFE6E0}'
  ].join('');
  document.head.appendChild(css);

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  /* ---------- telas ---------- */
  var pilha = [];
  function abre(titulo, montar) {
    var ov = el('div', 'mfp-ov'), top = el('div', 'mfp-top'), x = el('button', 'mfp-x', '←'); x.setAttribute('aria-label', 'Voltar');
    top.appendChild(x); top.appendChild(el('div', 'mfp-tt', titulo)); ov.appendChild(top);
    var inn = el('div', 'mfp-in'); ov.appendChild(inn); document.body.appendChild(ov);
    pilha.push(ov); history.pushState({ mfp: pilha.length }, '');
    x.onclick = function () { history.back(); };
    montar(inn); return inn;
  }
  var refresca = null;
  window.addEventListener('popstate', function () { var ov = pilha.pop(); if (ov) { try { audio.pause(); } catch (e) {} audio.onended = null; ov.remove(); if (!pilha.length) { refresca = null; atualizaCartao(); } else if (pilha.length === 1 && refresca) refresca(); } });
  function marca(k) { var f = le('feito', {}); f[k] = 1; guarda('feito', f); }

  function curva(i, c) { // desenho da “curva” de cada tom
    var p = ['M6 12 L46 12', 'M6 34 L46 8', 'M6 18 Q22 44 30 38 T46 10', 'M6 8 L46 40'][i];
    return '<svg width="52" height="48" viewBox="0 0 52 48"><rect x="1" y="1" width="50" height="46" rx="10" fill="#F6F1EA"/><path d="' + p + '" stroke="' + c + '" stroke-width="5" fill="none" stroke-linecap="round"/></svg>';
  }
  function grade(lista, cols, mostraDica) {
    var g = el('div', 'mfp-grid' + (cols === 2 ? ' g2' : '')), dica = el('div', 'mfp-dica', '👆 Toque em um som para ouvir.');
    lista.forEach(function (s) {
      var b = el('button', 'mfp-som', '<span class="l">' + s[0] + '</span><span class="z">' + s[1] + '</span><span class="y">' + s[2] + '</span><span class="pt">' + s[3] + '</span>');
      b.onclick = function () {
        Array.prototype.forEach.call(g.children, function (x) { x.classList.remove('on'); }); b.classList.add('on');
        fala(s[1]); if (mostraDica) dica.innerHTML = '<b>' + s[0] + '</b> · ' + s[4] + '. Exemplo: <b>' + s[2] + '</b> (' + s[3] + ').';
      };
      g.appendChild(b);
    });
    return [g, dica];
  }

  function oQueE() {
    abre('O que é o Pinyin', function (inn) {
      inn.appendChild(el('p', 'mfp-p', 'O <b>pinyin</b> é o jeito oficial de escrever os sons do mandarim com as letras do nosso alfabeto. É com ele que as crianças chinesas aprendem a ler, e é com ele que você digita chinês no celular.'));
      inn.appendChild(el('p', 'mfp-p', 'Cada sílaba tem 3 partes: a <b>inicial</b> (o som do começo), a <b>final</b> (o som do fim) e o <b>tom</b> (o acento em cima da vogal).'));
      var ex = el('button', 'mfp-tom', curva(0, TONS[0].c) + '<div><span class="py">mā</span><span class="z">妈</span><span class="d">m (inicial) + a (final) + 1º tom = “mãe”. Toque para ouvir.</span></div>');
      ex.onclick = function () { fala('妈'); }; inn.appendChild(ex);
      inn.appendChild(el('div', 'mfp-dica', 'Por que isso importa: em mandarim, o tom muda o sentido. <b>mā</b> é “mãe” e <b>mǎ</b> é “cavalo”. Com o pinyin, você lê a pronúncia certa antes de decorar os caracteres.'));
      var b = el('button', 'mfp-btn', 'Começar pelos 4 tons →'); b.onclick = function () { history.back(); setTimeout(tons, 250); }; inn.appendChild(b);
      marca('intro');
    });
  }
  function tons() {
    abre('Os 4 tons', function (inn) {
      inn.appendChild(el('p', 'mfp-p', 'A mesma sílaba <b>ma</b> com tons diferentes vira palavras diferentes. Toque em cada uma e repita em voz alta.'));
      TONS.forEach(function (t, i) {
        var b = el('button', 'mfp-tom', curva(i, t.c) + '<div><b>' + t.n + ' · ' + t.m + '</b><span class="py">' + t.py + '</span><span class="z">' + t.hz + '</span> <span style="font:600 15px Figtree,sans-serif;color:#5B6283">(' + t.pt + ')</span><span class="d">' + t.d + '</span></div>');
        b.onclick = function () { fala(t.hz); }; inn.appendChild(b);
      });
      var n = el('button', 'mfp-tom', '<svg width="52" height="48" viewBox="0 0 52 48"><rect x="1" y="1" width="50" height="46" rx="10" fill="#F6F1EA"/><circle cx="26" cy="26" r="6" fill="#5B6283"/></svg><div><b>Tom neutro · sem acento</b><span class="py">māma</span><span class="z">妈妈</span> <span style="font:600 15px Figtree,sans-serif;color:#5B6283">(mamãe)</span><span class="d">Curto e leve, sem acento. Aparece no fim de algumas palavras, como o segundo “ma”.</span></div>');
      n.onclick = function () { fala('妈妈'); }; inn.appendChild(n);
      var all = el('button', 'mfp-btn wh', '▶ Ouvir os 4 tons em sequência'); inn.appendChild(all);
      all.onclick = function () { var i = 0; (function prox() { if (i >= 4) { audio.onended = null; return; } fala(TONS[i].hz); i++; audio.onended = function () { setTimeout(prox, 350); }; })(); };
      inn.appendChild(el('div', 'mfp-dica', 'Dica: o acento sempre fica em cima da vogal. Quando tem duas vogais, ele vai no <b>a</b> ou no <b>o</b> (hǎo, gǒu); se não tiver, no <b>e</b>; e em <b>iu/ui</b> fica na segunda (liù, duì).'));
      var q = el('button', 'mfp-btn', 'Treinar: qual tom você ouviu? →'); q.onclick = function () { history.back(); setTimeout(treino, 250); }; inn.appendChild(q);
      marca('tons');
    });
  }
  function iniciais() {
    abre('Sons iniciais', function (inn) {
      inn.appendChild(el('p', 'mfp-p', 'São os 21 sons que começam a sílaba. A maioria é parecida com o português. Preste atenção nos pares com e sem <b>sopro de ar</b> (b/p, d/t, g/k) e nos sons novos (j, q, x, zh, ch, sh, r, z, c).'));
      var r = grade(INICIAIS, 3, true); inn.appendChild(r[1]); inn.appendChild(r[0]);
      inn.appendChild(el('div', 'mfp-dica', 'Teste do sopro: coloque a mão na frente da boca. No <b>p</b>, <b>t</b> e <b>k</b> do mandarim você sente o ar; no <b>b</b>, <b>d</b> e <b>g</b>, quase nada.'));
      inn.appendChild(el('p', 'mfp-mini', '<b>y</b> e <b>w</b> também aparecem no começo, mas funcionam como “i” e “u”: 一 yī (um), 我 wǒ (eu).'));
      marca('iniciais');
    });
  }
  function finais() {
    abre('Sons finais', function (inn) {
      inn.appendChild(el('p', 'mfp-p', 'São os sons que fecham a sílaba. Comece pelas 6 vogais simples e depois passe para as combinações.'));
      inn.appendChild(el('h3', 'mfp-h', 'Vogais simples'));
      var r = grade(FINAIS_S, 3, true); inn.appendChild(r[1]); inn.appendChild(r[0]);
      inn.appendChild(el('h3', 'mfp-h', 'Combinações mais usadas'));
      inn.appendChild(el('p', 'mfp-mini', 'Terminou em <b>-n</b>: a língua encosta atrás dos dentes. Terminou em <b>-ng</b>: o som sai pelo nariz, como em “bang”.'));
      var C = FINAIS_C.map(function (f) { return [f[0], f[1], f[2], f[3], '']; });
      var g = grade(C, 3, false); inn.appendChild(g[0]);
      marca('finais');
    });
  }
  function treino() {
    abre('Treino dos tons', function (inn) {
      var total = 8, i = 0, acertos = 0, rodada;
      inn.appendChild(el('p', 'mfp-p', 'Ouça e toque no tom certo. São ' + total + ' rodadas.'));
      var bar = el('div', 'mfp-bar', '<i style="width:0%"></i>'); inn.appendChild(bar);
      var cont = el('div', 'mfp-mini'); inn.appendChild(cont);
      var box = el('div'); inn.appendChild(box);
      function nova() {
        box.innerHTML = '';
        bar.firstChild.style.width = Math.round(i * 100 / total) + '%';
        if (i >= total) {
          box.appendChild(el('div', 'mfp-res ' + (acertos >= 6 ? 'ok' : 'no'), '<b>Você acertou ' + acertos + ' de ' + total + '.</b> ' + (acertos >= 6 ? 'Seu ouvido para os tons está ótimo.' : 'Volte nos 4 tons, ouça de novo e tente outra vez.')));
          var mel = le('melhor', 0); if (acertos > mel) guarda('melhor', acertos); marca('treino');
          var de = el('button', 'mfp-btn', 'Treinar de novo'); de.onclick = function () { i = 0; acertos = 0; nova(); }; box.appendChild(de);
          var v = el('button', 'mfp-btn wh', 'Voltar ao módulo'); v.onclick = function () { history.back(); }; box.appendChild(v);
          return;
        }
        cont.textContent = 'Rodada ' + (i + 1) + ' de ' + total;
        var grupo = QUIZ[Math.floor(Math.random() * QUIZ.length)], certo = Math.floor(Math.random() * 4);
        rodada = { g: grupo, c: certo };
        var ouv = el('button', 'mfp-btn wh', '🔊 Ouvir de novo'); ouv.onclick = function () { fala(grupo[certo][0]); };
        var gg = el('div', 'mfp-grid g2'), res = el('div');
        grupo.forEach(function (s, k) {
          var b = el('button', 'mfp-op', s[1] + '<small>' + TONS[k].n + '</small>');
          b.onclick = function () {
            if (rodada.feito) return; rodada.feito = 1;
            var ok = k === certo; if (ok) acertos++;
            b.classList.add(ok ? 'certa' : 'errada'); gg.children[certo].classList.add('certa');
            res.innerHTML = '<div class="mfp-res ' + (ok ? 'ok' : 'no') + '">' + (ok ? 'Isso! ' : 'Quase. ') + 'Era <b>' + grupo[certo][1] + '</b> (' + grupo[certo][0] + '), ' + TONS[certo].n + '.</div>';
            var px = el('button', 'mfp-btn', i + 1 >= total ? 'Ver resultado' : 'Próxima →'); px.onclick = function () { i++; nova(); }; res.appendChild(px);
          };
          gg.appendChild(b);
        });
        box.appendChild(ouv); box.appendChild(gg); box.appendChild(res);
        setTimeout(function () { fala(grupo[certo][0]); }, 250);
      }
      nova();
    });
  }
  function modulo() {
    abre('Alfabeto Pinyin', function (inn) {
      inn.appendChild(el('p', 'mfp-p', 'Aprenda a ler a pronúncia do mandarim com as letras do nosso alfabeto. Cada som tem áudio: toque e repita em voz alta.'));
      var lista = el('div', 'mfp-list'); inn.appendChild(lista);
      function desenha() {
      var f = le('feito', {}); lista.innerHTML = '';
      [['intro', '1. O que é o Pinyin', 'Inicial, final e tom', oQueE], ['tons', '2. Os 4 tons', 'mā, má, mǎ, mà e o tom neutro', tons], ['iniciais', '3. Sons iniciais', 'Os 21 sons do começo da sílaba', iniciais],
       ['finais', '4. Sons finais', 'Vogais simples e combinações', finais], ['treino', '5. Treino dos tons', 'Ouça e acerte o tom' + (le('melhor', 0) ? ' · seu recorde: ' + le('melhor', 0) + '/8' : ''), treino]].forEach(function (x) {
        var b = el('button', 'mfp-it', '<div>' + x[1] + '<small>' + x[2] + '</small></div><span class="mfp-ck' + (f[x[0]] ? ' on' : '') + '">✓</span>');
        b.onclick = x[3]; lista.appendChild(b);
      });
      }
      desenha(); refresca = desenha;
    });
  }

  /* ---------- cartão na tela inicial ---------- */
  function feitos() { var f = le('feito', {}); return ['intro', 'tons', 'iniciais', 'finais', 'treino'].filter(function (k) { return f[k]; }).length; }
  function atualizaCartao() { var s = document.querySelector('.mfp-card .tx>span'); if (s) s.textContent = textoCartao(); }
  function textoCartao() { var n = feitos(); return n ? n + ' de 5 partes concluídas · continue de onde parou.' : 'Leia a pronúncia do mandarim com o nosso alfabeto: tons, sons e treino com áudio.'; }
  function cartao() {
    if (document.querySelector('.mfp-sec') || !sessao()) return;
    var ancora = Array.prototype.find.call(document.querySelectorAll('h2,h3,div,span,p'), function (e) { return e.childElementCount === 0 && /^\s*Seu nível\s*$/.test(e.textContent); });
    if (!ancora) return;
    var linha = ancora.parentElement; if (!linha || !linha.parentElement) return;
    var sec = el('section', 'mfp-sec');
    var temNovidade = document.querySelector('.mfx-sec');
    if (!temNovidade) sec.appendChild(el('h3', 'mfp-h', 'Novidade no seu app'));
    var b = el('button', 'mfp-card', '<span class="ic">pīn</span><div class="tx"><b>Alfabeto Pinyin <span class="mfp-tag">NOVO</span></b><span>' + textoCartao() + '</span></div>');
    b.onclick = modulo; sec.appendChild(b);
    linha.parentElement.insertBefore(sec, linha);
  }
  var agenda = 0;
  new MutationObserver(function () { if (agenda) return; agenda = setTimeout(function () { agenda = 0; cartao(); }, 160); }).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener('DOMContentLoaded', cartao);
  if (/[?&#]pinyin\b/.test(location.href)) {
    var tent = 0, t = setInterval(function () { tent++; if (sessao()) { clearInterval(t); modulo(); } else if (tent > 40) clearInterval(t); }, 500);
  }
})();
