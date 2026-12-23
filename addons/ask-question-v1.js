/* TRU ASK A QUESTION v1 (Dec 23, 2026) - Dan: clients need an easy way to ask questions that get sent to Alan.
   Adds an "Ask a Mortgage Question" form on /book-a-call (under the calendar) and /fha-streamline-calculator (under
   the next-step box). It posts to the Helios form "Ask a Mortgage Question" (automation "Ask a Question -> Alan"):
   the question is added to the contact's Notes, Alan Platt gets a high-priority task, and the client gets a
   confirmation email. The topic and page go in front of the question because Helios forms cannot store them separately.
   The key below is Helios's public embed key (the same one in the embed code Helios gives out), not a secret.
   PostHog: data-tru-cta ask-question-send-<page> and event ask_question_sent {page, topic}; the typed text is never sent.
   Undo: point the loader back at tru-site-v127.js; pause the automation in Helios to stop the tasks and emails.
   Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  'use strict';
  if (window.__truAQ) return; window.__truAQ = true;
  var P = location.pathname.replace(/\/+$/, '') || '/';
  var CFG = {
    '/book-a-call': { h: 'Not ready to book? Ask a question.', topic: '' },
    '/fha-streamline-calculator': { h: 'Have a question about your numbers?', topic: 'Refinancing' }
  };
  var c = CFG[P]; if (!c) return;
  var ID = '4adbef94-f2bf-489c-b9da-6ece71a38576';
  var URL_ = 'https://qpusboskxgkwehsfuwpx.supabase.co/functions/v1/form-submit?automation_id=' + ID;
  var KEY = 'sb_publishable_UaRUDOWWTDOaU6IU3Mu1GA_82lKv8Qf';
  var TOPICS = ['Buying a home', 'Refinancing', 'HELOC or home equity', 'Wealth Builder', 'Investment property', 'Reverse mortgage', 'Credit or down payment help', 'Something else'];
  var slug = P.slice(1);

  var css = '#tru-askq{max-width:1040px;margin:26px auto 32px;padding:24px;background:#fff;border:1px solid #d5dee9;border-top:5px solid #D4A24A;border-radius:14px;box-shadow:0 8px 22px rgba(16,56,96,.1);color:#1b2a3d;font-family:Roboto,-apple-system,"Segoe UI",Arial,sans-serif;text-align:left}' +
    '#tru-askq *{box-sizing:border-box;font-family:inherit}' +
    '#tru-askq h2{font-size:26px!important;line-height:1.2!important;font-weight:900!important;color:#103860!important;margin:0 0 6px!important;padding:0!important;border:0!important;text-align:left!important}' +
    '#tru-askq h2::before,#tru-askq h2::after{display:none!important;content:none!important}' +
    '#tru-askq p{font-size:16px;line-height:1.5;margin:0 0 14px;color:#3b4a5c}' +
    '#tru-askq .g{display:grid;grid-template-columns:1fr 1fr;gap:12px 16px}#tru-askq .w{grid-column:1/-1}' +
    '#tru-askq label{display:block;font-size:14px;font-weight:700;color:#1b2a3d;margin:0 0 5px}' +
    '#tru-askq input,#tru-askq select,#tru-askq textarea{display:block;width:100%;height:auto;min-height:46px;margin:0;padding:10px 12px;border:1px solid #7f8fa2;border-radius:8px;background:#fff;color:#1b2a3d;font-size:16px;line-height:1.4}' +
    '#tru-askq textarea{min-height:104px;resize:vertical}' +
    '#tru-askq input:focus-visible,#tru-askq select:focus-visible,#tru-askq textarea:focus-visible,#tru-askq button:focus-visible{outline:3px solid #D4A24A;outline-offset:1px}' +
    '#tru-askq .hp{position:absolute!important;left:-9999px!important;width:1px;height:1px;overflow:hidden}' +
    '#tru-askq button{display:inline-block;margin:16px 0 0;padding:14px 28px;border:0;border-radius:10px;background:#103860;color:#fff;font-size:17px;font-weight:900;cursor:pointer}' +
    '#tru-askq button[disabled]{opacity:.6;cursor:default}' +
    '#tru-askq .m{margin:14px 0 0;padding:12px 14px;border-radius:8px;font-weight:700}#tru-askq .m.ok{background:#e7f5ec;color:#14622f}#tru-askq .m.er{background:#fdecec;color:#9b1c1c}' +
    '#tru-askq .m a{color:inherit;text-decoration:underline}' +
    '#tru-askq .f{font-size:12.5px;color:#51606f;margin:14px 0 0}' +
    '@media(max-width:640px){#tru-askq{margin:20px 10px 28px;padding:18px 16px}#tru-askq .g{grid-template-columns:1fr}#tru-askq h2{font-size:22px!important}#tru-askq button{width:100%}}';

  function build() {
    var s = document.createElement('section'); s.id = 'tru-askq'; s.setAttribute('aria-labelledby', 'tru-askq-h');
    s.innerHTML = '<h2 id="tru-askq-h">' + c.h + '</h2>' +
      '<p>Send it to our team and a mortgage advisor will get back to you. Please don\'t include Social Security or account numbers.</p>' +
      '<form><div class="g">' +
      '<div><label for="aq-n">Full name</label><input id="aq-n" class="ph-no-capture" name="name" autocomplete="name" maxlength="120" required></div>' +
      '<div><label for="aq-e">Email address</label><input id="aq-e" class="ph-no-capture" type="email" name="email" autocomplete="email" maxlength="160" required></div>' +
      '<div><label for="aq-t">What is your question about?</label><select id="aq-t" name="topic" required><option value="">Choose a topic</option>' +
      TOPICS.map(function (t) { return '<option' + (t === c.topic ? ' selected' : '') + '>' + t + '</option>'; }).join('') + '</select></div>' +
      '<div><label for="aq-p">Phone (optional)</label><input id="aq-p" class="ph-no-capture" type="tel" name="phone" autocomplete="tel" maxlength="30"></div>' +
      '<div class="w"><label for="aq-q">Your question</label><textarea id="aq-q" class="ph-no-capture" name="q" maxlength="1500" required></textarea></div>' +
      '</div><div class="hp" aria-hidden="true"><label for="aq-w">Leave this blank</label><input id="aq-w" name="company_site" tabindex="-1" autocomplete="off"></div>' +
      '<button type="submit" data-tru-cta="ask-question-send-' + slug + '">Send My Question</button><div role="status" aria-live="polite"></div></form>' +
      '<p class="f">By sending this, you agree our team may contact you by email or phone about your question. Not a loan application or a commitment to lend. Dan Frio | NMLS #246527 | PBT Bancorp | NMLS #257781 | Equal Housing Lender</p>';
    var f = s.querySelector('form'), st = s.querySelector('[role=status]'), b = f.querySelector('button');
    function say(k, h) { st.innerHTML = '<div class="m ' + k + '">' + h + '</div>'; }
    f.addEventListener('submit', function (e) {
      e.preventDefault(); e.stopPropagation();
      var v = function (n) { return (f.elements[n].value || '').trim(); };
      if (!v('name') || !v('q')) { say('er', 'Please fill in your name and your question.'); return; }
      var okMsg = 'Thanks! Your question is on its way to our team. Want to talk it through sooner? Call <a href="tel:+18447755626">844-775-5626</a>.';
      if (v('company_site')) { say('ok', okMsg); return; }
      b.disabled = true; b.textContent = 'Sending...'; st.innerHTML = '';
      var topic = v('topic');
      fetch(URL_, {
        method: 'POST', headers: { 'Content-Type': 'application/json', apikey: KEY },
        body: JSON.stringify({ form_name: 'Ask a Mortgage Question', automation_id: ID, fields: {
          name: v('name'), email: v('email'), 'field-1798063963003': topic, phone: v('phone'),
          notes: 'Topic: ' + topic + ' | Page: ' + P + ' | Question: ' + v('q')
        } })
      }).then(function (r) {
        if (!r.ok) throw new Error('status ' + r.status);
        say('ok', okMsg); f.reset();
        try { if (window.posthog && posthog.capture) posthog.capture('ask_question_sent', { page: P, topic: topic }); } catch (x) {}
      }).catch(function () {
        say('er', 'That didn\'t go through. Please try again, or call <a href="tel:+18447755626">844-775-5626</a>.');
      }).then(function () { b.disabled = false; b.textContent = 'Send My Question'; });
    });
    return s;
  }

  function place() {
    if (document.getElementById('tru-askq')) return true;
    var ref;
    if (P === '/book-a-call') {
      ref = [].filter.call(document.querySelectorAll('#tru-book h2'), function (h) { return /What happens on the call/i.test(h.textContent); })[0];
      if (!ref) return false; ref.parentNode.insertBefore(build(), ref);
    } else {
      ref = document.getElementById('tru-cnext');
      if (!ref) return false; ref.parentNode.insertBefore(build(), ref.nextSibling);
    }
    var t = document.createElement('style'); t.textContent = css; document.head.appendChild(t);
    return true;
  }
  function go() { var n = 0; (function tick() { if (!place() && n++ < 40) setTimeout(tick, 250); })(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
