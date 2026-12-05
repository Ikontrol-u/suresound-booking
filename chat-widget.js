/*!
 * Sure Sound Entertainment – website chat widget
 * Add ONE line before </body> on every page you want the chat on:
 *
 *   <script src="/chat-widget.js" data-endpoint="PASTE_WEB_APP_URL_HERE" defer></script>
 *
 * Use data-endpoint="demo" to try it without the backend.
 * The button sits bottom-left, above the Netlify badge and clear of the WhatsApp button.
 */
(function () {
  'use strict';
  if (window.__ssChatLoaded) return;
  window.__ssChatLoaded = true;

  var script = document.currentScript || document.querySelector('script[data-endpoint]');
  var ENDPOINT = (script && script.getAttribute('data-endpoint')) || 'demo';
  var BOOK_URL = (script && script.getAttribute('data-book-url')) || '/book';
  var STORE_KEY = 'ssChat.v1';
  var GREETING = "Hi! 👋 I'm the Sure Sound booking assistant. I can check if your date is free, answer questions, or take your booking request. What's the occasion?";
  var CHIPS = ['Is my date free?', 'What are your prices?', 'Book a wedding', 'Book a birthday'];

  /* ---------------- styles ---------------- */
  var css = "\
.ssc-btn{position:fixed;left:18px;bottom:calc(76px + env(safe-area-inset-bottom));z-index:2147483000;display:flex;align-items:center;gap:10px;height:60px;padding:0 20px 0 16px;border:0;border-radius:999px;cursor:pointer;color:#fff;background:linear-gradient(135deg,#4b22d8,#c936d9);box-shadow:0 12px 30px rgba(0,0,0,.4),0 0 0 1px rgba(255,255,255,.12) inset;font:800 15px Montserrat,Inter,system-ui,sans-serif;letter-spacing:.2px;transition:transform .15s}\
.ssc-btn:hover{transform:translateY(-2px)}\
.ssc-btn:focus-visible,.ssc-panel button:focus-visible,.ssc-panel textarea:focus-visible{outline:3px solid #f3cf7a;outline-offset:2px}\
.ssc-btn svg{width:26px;height:26px;flex:none}\
.ssc-btn .ssc-dot{position:absolute;top:6px;left:40px;width:10px;height:10px;border-radius:50%;background:#f3cf7a;box-shadow:0 0 0 2px #4b22d8}\
.ssc-btn[aria-expanded=true]{opacity:0;pointer-events:none}\
.ssc-panel{position:fixed;left:18px;bottom:calc(76px + env(safe-area-inset-bottom));z-index:2147483001;margin:0;padding:0;box-sizing:border-box;width:min(380px,calc(100vw - 36px));height:min(600px,calc(100vh - 96px));height:min(600px,calc(100dvh - 96px));display:flex;flex-direction:column;background:#140a2e;color:#fff;border-radius:22px;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.12);font:15px/1.45 Inter,system-ui,sans-serif;transform-origin:bottom left;animation:ssc-in .18s ease-out}\
.ssc-panel[hidden]{display:none}\
.ssc-panel *,.ssc-panel *::before,.ssc-panel *::after{box-sizing:border-box}\
.ssc-panel p,.ssc-panel div,.ssc-panel form{margin:0}\
@keyframes ssc-in{from{opacity:0;transform:translateY(12px) scale(.98)}to{opacity:1;transform:none}}\
.ssc-head{display:flex;align-items:center;gap:12px;padding:14px 14px 14px 16px;background:linear-gradient(135deg,#4b22d8,#c936d9)}\
.ssc-av{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:rgba(255,255,255,.18);flex:none}\
.ssc-av svg{width:22px;height:22px}\
.ssc-title{flex:1;min-width:0}\
.ssc-title b{display:block;font:900 italic 16px Montserrat,Inter,sans-serif;letter-spacing:.3px}\
.ssc-title span{display:block;font-size:12.5px;color:rgba(255,255,255,.85)}\
.ssc-title span::before{content:'';display:inline-block;width:7px;height:7px;border-radius:50%;background:#7CFFB2;margin-right:6px;vertical-align:1px}\
.ssc-icon{width:40px;height:40px;border:0;border-radius:12px;background:rgba(255,255,255,.14);color:#fff;cursor:pointer;display:grid;place-items:center;flex:none}\
.ssc-icon svg{width:20px;height:20px}\
.ssc-log{flex:1;overflow-y:auto;padding:16px 14px 6px;display:flex;flex-direction:column;gap:10px;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.2) transparent;overscroll-behavior:contain}\
.ssc-msg{max-width:86%;padding:10px 14px;border-radius:18px;white-space:pre-wrap;word-wrap:break-word}\
.ssc-msg a{color:#f3cf7a;font-weight:600}\
.ssc-bot{align-self:flex-start;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.1);border-bottom-left-radius:6px}\
.ssc-user{align-self:flex-end;background:linear-gradient(135deg,#4b22d8,#c936d9);border-bottom-right-radius:6px}\
.ssc-ok{align-self:stretch;max-width:none;background:rgba(124,255,178,.1);border:1px solid rgba(124,255,178,.35);font-size:14px}\
.ssc-typing{display:inline-flex;gap:4px;align-items:center;padding:14px 16px}\
.ssc-typing i{width:7px;height:7px;border-radius:50%;background:#f3cf7a;animation:ssc-b 1s infinite ease-in-out}\
.ssc-typing i:nth-child(2){animation-delay:.15s}.ssc-typing i:nth-child(3){animation-delay:.3s}\
@keyframes ssc-b{0%,80%,100%{opacity:.3;transform:translateY(0)}40%{opacity:1;transform:translateY(-4px)}}\
.ssc-chips{display:flex;flex-wrap:wrap;gap:8px;padding:4px 14px 10px}\
.ssc-chips button{border:1px solid rgba(243,207,122,.5);background:rgba(243,207,122,.08);color:#f3cf7a;border-radius:999px;padding:8px 13px;font:600 13.5px Inter,system-ui,sans-serif;cursor:pointer;min-height:36px}\
.ssc-chips button:hover{background:rgba(243,207,122,.18)}\
.ssc-form{display:flex;gap:8px;align-items:flex-end;padding:10px 12px calc(12px + env(safe-area-inset-bottom));border-top:1px solid rgba(255,255,255,.1);background:#1b0f3d}\
.ssc-form textarea{flex:1;resize:none;margin:0;overflow-y:auto;scrollbar-width:none;max-height:110px;min-height:44px;padding:11px 14px;border-radius:14px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:#fff;font:16px/1.35 Inter,system-ui,sans-serif}\
.ssc-form textarea::placeholder{color:rgba(255,255,255,.5)}\
.ssc-send{width:44px;height:44px;border:0;border-radius:14px;background:linear-gradient(135deg,#4b22d8,#c936d9);color:#fff;cursor:pointer;display:grid;place-items:center;flex:none}\
.ssc-send:disabled{opacity:.45;cursor:default}\
.ssc-send svg{width:20px;height:20px}\
.ssc-foot{font-size:11.5px;color:rgba(255,255,255,.45);text-align:center;padding:0 12px 8px;background:#1b0f3d}\
.ssc-foot a{color:rgba(255,255,255,.7)}\
@media (max-width:520px){\
 .ssc-btn{left:14px;bottom:calc(68px + env(safe-area-inset-bottom));height:56px;padding:0 16px 0 14px}\
 .ssc-btn .ssc-label{display:none}.ssc-btn{width:56px;padding:0;justify-content:center}.ssc-btn .ssc-dot{left:36px}\
 .ssc-panel{left:0;right:0;bottom:0;width:100%;height:100%;height:100dvh;border-radius:0}\
 .ssc-foot{padding-bottom:calc(58px + env(safe-area-inset-bottom))}\
}\
@media (prefers-reduced-motion:reduce){.ssc-panel{animation:none}.ssc-typing i{animation:none;opacity:.8}.ssc-btn{transition:none}}";

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  /* ---------------- markup ---------------- */
  var ICON_CHAT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/></svg>';
  var ICON_NOTE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>';
  var ICON_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var ICON_RESET = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>';
  var ICON_SEND = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'ssc-btn';
  btn.setAttribute('aria-label', 'Chat with Sure Sound');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'ssc-panel');
  btn.innerHTML = ICON_CHAT + '<span class="ssc-label">Ask about your date</span><span class="ssc-dot" aria-hidden="true"></span>';

  var panel = document.createElement('div');
  panel.className = 'ssc-panel';
  panel.id = 'ssc-panel';
  panel.hidden = true;
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Sure Sound chat');
  panel.innerHTML =
    '<div class="ssc-head">' +
      '<div class="ssc-av">' + ICON_NOTE + '</div>' +
      '<div class="ssc-title"><b>SURE SOUND</b><span>Booking assistant · online</span></div>' +
      '<button type="button" class="ssc-icon" data-act="reset" aria-label="Start a new chat" title="New chat">' + ICON_RESET + '</button>' +
      '<button type="button" class="ssc-icon" data-act="close" aria-label="Close chat">' + ICON_X + '</button>' +
    '</div>' +
    '<div class="ssc-log" role="log" aria-live="polite" aria-relevant="additions"></div>' +
    '<div class="ssc-chips"></div>' +
    '<form class="ssc-form" autocomplete="off">' +
      '<label for="ssc-input" style="position:absolute;left:-9999px">Your message</label>' +
      '<textarea id="ssc-input" rows="1" maxlength="1000" placeholder="Type your message…" enterkeyhint="send"></textarea>' +
      '<button type="submit" class="ssc-send" aria-label="Send">' + ICON_SEND + '</button>' +
    '</form>' +
    '<div class="ssc-foot">Prefer a form? <a href="' + BOOK_URL + '">Book here</a></div>';

  function mount() {
    document.body.appendChild(btn);
    document.body.appendChild(panel);
  }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);

  var log = panel.querySelector('.ssc-log');
  var chips = panel.querySelector('.ssc-chips');
  var form = panel.querySelector('.ssc-form');
  var input = panel.querySelector('textarea');
  var send = panel.querySelector('.ssc-send');

  /* ---------------- state ---------------- */
  var state = load() || { messages: [] };   // {role:'user'|'model', text, ok?}
  var busy = false;

  function load() {
    try { return JSON.parse(sessionStorage.getItem(STORE_KEY)); } catch (e) { return null; }
  }
  function save() {
    try { sessionStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
  }

  /* ---------------- rendering ---------------- */
  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function format(text) {
    var html = escapeHtml(text);
    html = html.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
    html = html.replace(/(https?:\/\/[^\s<]+[^\s<.,!?)])/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
    html = html.replace(/(^|[\s(])(\/book)\b/g, '$1<a href="' + BOOK_URL + '">booking form</a>');
    return html;
  }
  function bubble(msg) {
    var el = document.createElement('div');
    el.className = 'ssc-msg ' + (msg.ok ? 'ssc-ok' : msg.role === 'user' ? 'ssc-user' : 'ssc-bot');
    el.innerHTML = format(msg.text);
    log.appendChild(el);
    return el;
  }
  function renderAll() {
    log.innerHTML = '';
    bubble({ role: 'model', text: GREETING });
    state.messages.forEach(bubble);
    renderChips();
    scroll();
  }
  function renderChips() {
    chips.innerHTML = '';
    if (state.messages.length) { chips.hidden = true; return; }
    chips.hidden = false;
    CHIPS.forEach(function (label) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      b.addEventListener('click', function () { submit(label); });
      chips.appendChild(b);
    });
  }
  function scroll() { log.scrollTop = log.scrollHeight; }
  function typing(on) {
    var t = log.querySelector('.ssc-typing');
    if (on && !t) {
      t = document.createElement('div');
      t.className = 'ssc-msg ssc-bot ssc-typing';
      t.setAttribute('aria-label', 'Typing');
      t.innerHTML = '<i></i><i></i><i></i>';
      log.appendChild(t);
      scroll();
    } else if (!on && t) t.remove();
  }

  /* ---------------- open / close ---------------- */
  var rendered = false;
  function open() {
    if (!rendered) { renderAll(); rendered = true; }
    panel.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    var dot = btn.querySelector('.ssc-dot'); if (dot) dot.remove();
    setTimeout(function () { scroll(); input.focus(); }, 30);
  }
  function close() {
    panel.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    btn.focus();
  }
  btn.addEventListener('click', open);
  panel.addEventListener('click', function (e) {
    var act = e.target.closest && e.target.closest('[data-act]');
    if (!act) return;
    if (act.getAttribute('data-act') === 'close') close();
    if (act.getAttribute('data-act') === 'reset') {
      state = { messages: [] }; save(); renderAll(); input.focus();
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !panel.hidden) close();
  });
  // Any link on the page to #chat opens the widget
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href="#chat"]');
    if (a) { e.preventDefault(); open(); }
  });

  /* ---------------- sending ---------------- */
  function autosize() {
    input.style.height = 'auto';
    input.style.height = Math.min(input.scrollHeight, 110) + 'px';
  }
  input.addEventListener('input', autosize);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); form.requestSubmit ? form.requestSubmit() : submit(input.value); }
  });
  form.addEventListener('submit', function (e) { e.preventDefault(); submit(input.value); });

  function submit(text) {
    text = String(text || '').trim();
    if (!text || busy) return;
    input.value = ''; autosize();
    var userMsg = { role: 'user', text: text.slice(0, 1000) };
    state.messages.push(userMsg);
    save();
    bubble(userMsg);
    renderChips();
    scroll();
    ask();
  }

  function ask() {
    busy = true; send.disabled = true;
    typing(true);
    var history = state.messages.filter(function (m) { return !m.ok; })
      .map(function (m) { return { role: m.role, text: m.text }; }).slice(-24);

    var request = ENDPOINT === 'demo' ? demoReply(history) : fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },   // no CORS preflight
      body: JSON.stringify({ messages: history })
    }).then(function (r) { return r.json(); });

    Promise.resolve(request).then(function (data) {
      var reply = (data && data.reply) || "Sorry, something went wrong. You can book here: " + location.origin + BOOK_URL;
      var botMsg = { role: 'model', text: reply };
      state.messages.push(botMsg);
      typing(false);
      bubble(botMsg);
      if (data && data.bookingSent) {
        var ok = { role: 'model', ok: true, text: '✅ Booking request sent to Keith. Watch your inbox – he’ll be in touch to confirm.' };
        state.messages.push(ok);
        bubble(ok);
      }
    }).catch(function () {
      typing(false);
      var err = { role: 'model', text: "Sorry, I can't connect right now. Please try again, or use the booking form: " + location.origin + BOOK_URL };
      bubble(err);
      state.messages.pop(); // let them resend the same message
    }).then(function () {
      save();
      busy = false; send.disabled = false;
      scroll();
    });
  }

  /* ---------------- demo mode (no backend) ---------------- */
  var demo = { step: null, data: {} };
  function demoReply(history) {
    var last = history[history.length - 1].text;
    var t = last.toLowerCase();
    var reply;

    function nextFree(from, n) {
      var out = [], d = new Date(from);
      for (var i = 0; i < 90 && out.length < n; i++) {
        d.setDate(d.getDate() + 1);
        var day = d.getDay();
        if ((day === 5 || day === 6 || day === 0) && !fakeBooked(d)) out.push(pretty(d));
      }
      return out;
    }
    function fakeBooked(d) { return (d.getDate() * 7 + d.getMonth()) % 3 === 0; }
    function pretty(d) { return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); }
    function findDate(s) {
      var months = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
      var m = s.match(/(\d{1,2})(?:st|nd|rd|th)?\s+(?:of\s+)?([a-z]{3})[a-z]*\s*(\d{4})?/);
      if (m && months.indexOf(m[2]) > -1) {
        var now = new Date(), y = m[3] ? +m[3] : now.getFullYear();
        var d = new Date(y, months.indexOf(m[2]), +m[1]);
        if (!m[3] && d < now) d.setFullYear(y + 1);
        return d;
      }
      var n = s.match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
      if (n) return new Date(+(n[3].length === 2 ? '20' + n[3] : n[3]), +n[2] - 1, +n[1]);
      if (/next saturday|this saturday/.test(s)) { var x = new Date(); x.setDate(x.getDate() + ((6 - x.getDay() + 7) % 7 || 7)); return x; }
      if (/next friday|this friday/.test(s)) { var f = new Date(); f.setDate(f.getDate() + ((5 - f.getDay() + 7) % 7 || 7)); return f; }
      return null;
    }

    var date = findDate(t);
    if (demo.step === 'confirm' && /^(yes|yep|yeah|correct|confirm|go ahead|send)/.test(t)) {
      demo.step = null;
      return delay({ reply: "Done! 🎉 Your request for " + demo.data.date + " has gone to Keith. This isn't confirmed yet: once Keith accepts, you'll get an email with a link to pay the £50 non-refundable deposit that secures your date.", bookingSent: true });
    }
    if (demo.step === 'details' && /@/.test(t)) {
      demo.step = 'confirm';
      return delay({ reply: "Lovely, thanks. Here's what I'll send Keith:\n\n• " + (demo.data.type || 'Party') + " on " + demo.data.date + "\n• Contact: " + last.trim() + "\n\n(In the live version I'd also ask for venue, times and guest numbers.) Shall I send it?" });
    }
    if (date) {
      var day = date.getDay();
      if (day !== 5 && day !== 6 && day !== 0) {
        reply = pretty(date) + " is a " + date.toLocaleDateString('en-GB', { weekday: 'long' }) + ". Keith only takes Friday, Saturday and Sunday bookings. The nearest free nights are " + nextFree(date, 2).join(' and ') + ". Would one of those work?";
      } else if (fakeBooked(date)) {
        reply = "Sorry, " + pretty(date) + " is already booked 😕 The next free nights are " + nextFree(date, 2).join(' and ') + ". Would either of those work?";
      } else {
        demo.data.date = pretty(date);
        demo.step = 'details';
        reply = "Good news: " + pretty(date) + " is free! 🎶 Want me to take a booking request? What's your name, email and phone number?";
      }
    } else if (/price|cost|how much|package|quote/.test(t)) {
      reply = "Keith will add his packages here. For now, prices depend on the event and hours. Tell me your date and I'll check it's free, then Keith can send you a quote. A £50 non-refundable deposit secures the date.";
    } else if (/wedding|birthday|party|book/.test(t)) {
      demo.data.type = /wedding/.test(t) ? 'Wedding' : /birthday/.test(t) ? 'Birthday' : 'Party';
      reply = "Brilliant, I'd love to help with your " + demo.data.type.toLowerCase() + "! What date are you thinking? (Keith does Fridays, Saturdays and Sundays.)";
    } else if (/free|available|date/.test(t)) {
      reply = "Which date do you have in mind? For example, “Saturday 14 June”. Or if you're flexible, the next free nights are " + nextFree(new Date(), 3).join(', ') + ".";
    } else if (/deposit|pay/.test(t)) {
      reply = "A £50 non-refundable deposit secures your date. Keith reviews your request first, then sends a confirmation with a payment link (PayPal, Apple Pay and more).";
    } else if (/^(hi|hello|hey|hiya)/.test(t)) {
      reply = "Hi there! Are you planning a wedding, a birthday or another celebration?";
    } else {
      reply = "Good question! This is the demo, so I can only do the basics. In the live version I'd answer from Keith's info. Try asking if a date is free!";
    }
    return delay({ reply: reply });
  }
  function delay(v) { return new Promise(function (r) { setTimeout(function () { r(v); }, 700 + Math.random() * 500); }); }
})();
