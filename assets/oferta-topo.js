/* Oferta no topo (Raio-X 02/01/2027): mostra os planos logo depois do topo da página.
   Lê nome e preço dos próprios cartões de planos da página e cada botão aciona o botão original,
   então pop-up, UTMs e checkout continuam exatamente como estão. Não remove nada da página. */
(function () {
  if (window.__ofTopo) return;
  window.__ofTopo = 1;
  var PRECO = /R\$\s?\d{1,3}(\.\d{3})*(,\d{2})?/;

  function visivel(el) {
    for (var e = el; e && e !== document.body; e = e.parentElement) {
      var cs = getComputedStyle(e);
      if (cs.display === 'none' || cs.visibility === 'hidden' || e.hidden) return false;
    }
    return true;
  }
  function riscado(el, card) {
    for (var e = el; e && e !== card; e = e.parentElement) {
      if (/^(S|DEL|STRIKE)$/.test(e.tagName)) return true;
      if ((getComputedStyle(e).textDecorationLine || '').indexOf('line-through') >= 0) return true;
    }
    return false;
  }
  function dentroDe(el, card, sel) {
    for (var e = el; e && e !== card; e = e.parentElement) if (e.matches && e.matches(sel)) return true;
    return false;
  }
  function precoDe(card, btn) {
    var prefer = card.querySelector('.now, .pr b, .pr strong, .price b, .price strong, .preco b, .preco strong, .valor, .price, .preco');
    var ptxt = prefer ? prefer.textContent.replace(/\s+/g, '') .replace('R$', 'R$ ') : '';
    if (prefer && !riscado(prefer, card) && PRECO.test(ptxt)) return ptxt.match(PRECO)[0];
    var els = card.querySelectorAll('b, strong, span, div, p');
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      if (btn.contains(e) || e.contains(btn)) continue;
      if (dentroDe(e, card, 'li, ul, small')) continue;
      var own = '';
      for (var n = e.firstChild; n; n = n.nextSibling) if (n.nodeType === 3) own += n.textContent;
      if (PRECO.test(own) && !riscado(e, card)) return own.match(PRECO)[0];
    }
    var t = btn.textContent.match(PRECO);
    return t ? t[0] : '';
  }
  function antigoDe(card) {
    var s = card.querySelector('s, del, strike, .from, .old, .de');
    return s && PRECO.test(s.textContent) ? s.textContent.match(PRECO)[0] : '';
  }
  function nomeDe(card) {
    var h = card.querySelector('h3, h4, .nome, .plan-name');
    var t = (h ? h.textContent : '').replace(/\s+/g, ' ').trim();
    if (/especial/i.test(t)) return 'Completo';
    if (/complet/i.test(t)) return 'Completo';
    if (/b[áa]sic/i.test(t)) return 'Básico';
    if (!t || t.length > 40) {
      var og = document.querySelector('meta[property="og:site_name"]');
      t = (og && og.content) || document.title.split(/[|·–—-]/)[0].trim();
    }
    return t;
  }

  function montar() {
    if (document.querySelector('.oftopo')) return;
    var sec = document.querySelector('#oferta, #planos, #preco, [data-oferta]');
    if (!sec || !visivel(sec)) return;
    var cand = [].slice.call(sec.querySelectorAll('a, button')).filter(function (b) {
      var href = b.getAttribute('href') || '';
      var compra = /checkout|buy|comprar/i.test(b.className || '') || b.hasAttribute('data-ck') || b.hasAttribute('data-buy');
      if (href.length > 1 && href.charAt(0) === '#' && !compra) return false;
      return /quero|comprar|garantir|escolher|assinar|come[çc]ar/i.test(b.textContent) && visivel(b);
    });
    var planos = [], cards = [];
    cand.forEach(function (b) {
      var card = b.parentElement;
      while (card && card !== sec && !card.querySelector('h3, h4') && !/(^|\s)(price|plan|plano|card|box)(\s|$)/.test(card.className || '')) card = card.parentElement;
      if (!card || card === sec || cards.indexOf(card) >= 0) return;
      var preco = precoDe(card, b);
      if (!preco) return;
      cards.push(card);
      planos.push({ btn: b, nome: nomeDe(card), preco: preco, antigo: antigoDe(card) });
    });
    if (planos.length < 1 || planos.length > 3) return;

    var hero = document.querySelector('section.hero, .hero, #hero');
    var alvo = hero;
    if (!alvo) {
      var v = document.querySelector('vturb-smartplayer, .kvsl, video');
      alvo = v && (v.closest('section') || v.parentElement);
    }
    if (!alvo || alvo.contains(sec)) return;

    var st = document.createElement('style');
    st.textContent =
      '.oftopo{padding:8px 16px 28px;box-sizing:border-box}' +
      '.oftopo-in{max-width:680px;margin:0 auto;background:#fff;color:#14171f;border:1px solid rgba(20,23,31,.12);border-radius:18px;padding:18px 18px 16px;box-shadow:0 6px 24px rgba(20,23,31,.08);font-family:inherit}' +
      '.oftopo-k{margin:0 0 12px;font-size:15px;font-weight:800;letter-spacing:.02em;text-transform:uppercase;color:#14171f}' +
      '.oftopo-r{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 0;border-top:1px solid rgba(20,23,31,.1)}' +
      '.oftopo-r:first-of-type{border-top:0;padding-top:0}' +
      '.oftopo-n{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1 1 auto}' +
      '.oftopo-n b{font-size:17px;line-height:1.25;color:#14171f}' +
      '.oftopo-n span{font-size:15px;color:#3b4150}' +
      '.oftopo-n span strong{display:block;white-space:nowrap;font-size:18px;color:#14171f}' +
      '.oftopo-r .oftopo-b{flex:0 0 auto;width:auto!important;min-width:0!important;margin:0!important;padding:12px 16px!important;font-size:15px!important;line-height:1.2!important;white-space:nowrap;text-align:center}' +
      '.oftopo-r .oftopo-b::after,.oftopo-r .oftopo-b::before{content:none!important;display:none!important}' +
      '.oftopo-m{margin:12px 0 0;font-size:15px;color:#3b4150;text-align:center}' +
      '.oftopo-v{display:block;margin-top:8px;font-size:15px;font-weight:700;text-align:center;color:#14171f;text-decoration:underline}';
    document.head.appendChild(st);

    var box = document.createElement('section');
    box.className = 'oftopo';
    box.setAttribute('aria-label', 'Planos');
    var inn = document.createElement('div');
    inn.className = 'oftopo-in';
    var k = document.createElement('p');
    k.className = 'oftopo-k';
    k.textContent = planos.length > 1 ? 'Planos · pagamento único' : 'Preço · pagamento único';
    inn.appendChild(k);
    planos.forEach(function (p) {
      var r = document.createElement('div');
      r.className = 'oftopo-r';
      var n = document.createElement('div');
      n.className = 'oftopo-n';
      var nb = document.createElement('b');
      nb.textContent = p.nome;
      var ns = document.createElement('span');
      if (p.antigo && p.antigo !== p.preco) ns.appendChild(document.createTextNode('de ' + p.antigo));
      var pr = document.createElement('strong');
      pr.textContent = p.preco;
      ns.appendChild(pr);
      n.appendChild(nb);
      n.appendChild(ns);
      var c = p.btn.cloneNode(false);
      c.removeAttribute('id');
      [].slice.call(c.attributes).forEach(function (a) { if (/^data-/.test(a.name) || a.name === 'onclick') c.removeAttribute(a.name); });
      if (c.tagName === 'A') c.setAttribute('href', '#');
      c.classList.add('oftopo-b');
      var orig = p.btn.textContent.replace(/[→➜>]+/g, '').replace(/\s+/g, ' ').trim();
      c.textContent = p.nome.length <= 12 ? 'Quero o ' + p.nome : (orig.length <= 24 ? orig : 'Quero agora');
      c.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        p.btn.click();
      });
      r.appendChild(n);
      r.appendChild(c);
      inn.appendChild(r);
    });
    var m = document.createElement('p');
    m.className = 'oftopo-m';
    m.textContent = /7 dias de garantia/i.test(sec.textContent) ? 'Acesso na hora no seu e-mail · 7 dias de garantia' : 'Acesso na hora no seu e-mail';
    inn.appendChild(m);
    var v = document.createElement('a');
    v.className = 'oftopo-v';
    v.href = '#' + (sec.id || 'oferta');
    v.textContent = planos.length > 1 ? 'Ver tudo o que vem em cada plano ↓' : 'Ver tudo o que vem ↓';
    inn.appendChild(v);
    box.appendChild(inn);
    alvo.parentNode.insertBefore(box, alvo.nextSibling);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(montar, 300); });
  else setTimeout(montar, 300);
})();
