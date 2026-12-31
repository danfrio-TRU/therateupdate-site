/* TRU OPTIONS FORM v3 (Dec 31, 2026) - v2 plus a buyer version on /get-pre-approved (and /home-purchase, which forwards there)
   and an investor version on /dscr-loans. The homeowner version is unchanged on /homeowner-options and /refinance-calculator. Posts to the Helios function "options-form", which records
   exactly what was ticked, gives Chris Morrow (backup Alan Platt) a call task and starts the matching email series
   only if the email box was ticked. The key below is Helios's public embed key, not a secret.
   PostHog: data-tru-cta options-form-<page>, event options_form_sent {page, goal}; no personal details are sent.
   Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  'use strict';
  if (window.__truOF) return; window.__truOF = true;
  var P = location.pathname.replace(/\/+$/, '') || '/';
  var HOME = { h: 'See which option fits you', p: 'Tell us what you want to do. A mortgage advisor will go over your choices with you, side by side. No credit pull to talk.', q: 'What do you want to do?', st: 'Where is the property?', g: [['lower', 'Lower my rate or payment'], ['payoff', 'Pay my home off sooner'], ['cash', 'Get cash or pay off debt'], ['renovate', 'Fix up my home']] };
  var BUY = { h: 'Not ready to apply? Start here', p: 'Tell us where you are. A mortgage advisor will go over your price range, down payment and loan choices with you. No credit pull to talk.', q: 'When do you want to buy?', st: 'Where do you want to buy?', g: [['buy_now', 'I\'m ready now'], ['buy_3mo', 'In the next 3 months'], ['buy_12mo', 'In 3 to 12 months'], ['buy_start', 'Just getting started']] };
  var INV = { h: 'Tell us about your rental plans', p: 'A mortgage advisor will go over the rent, the payment and your loan choices with you. No credit pull to talk.', q: 'What do you want to do?', st: 'Where is the property?', g: [['inv_buy', 'Buy a rental, 1 to 4 units'], ['inv_buy8', 'Buy 5 to 8 units'], ['inv_refi', 'Refinance a rental'], ['inv_cash', 'Get cash out of a rental']] };
  var CFG = { '/homeowner-options': { before: /^Not sure which one fits/i, t: HOME }, '/refinance-calculator': { before: /^Refinance, HELOC or home equity loan/i, t: HOME },
    '/get-pre-approved': { before: /^What You Need to Get Pre-Approved/i, t: BUY }, '/home-purchase': { before: /^What You Need to Get Pre-Approved/i, t: BUY }, '/dscr-loans': { before: /^Have a rental property in mind/i, t: INV } };
  var c = CFG[P]; if (!c) return; var T = c.t;
  var URL_ = 'https://qpusboskxgkwehsfuwpx.supabase.co/functions/v1/options-form', KEY = 'sb_publishable_UaRUDOWWTDOaU6IU3Mu1GA_82lKv8Qf';
  var ST = 'AL Alabama,AK Alaska,AZ Arizona,AR Arkansas,CA California,CO Colorado,CT Connecticut,DE Delaware,DC District of Columbia,FL Florida,GA Georgia,HI Hawaii,ID Idaho,IL Illinois,IN Indiana,IA Iowa,KS Kansas,KY Kentucky,LA Louisiana,ME Maine,MD Maryland,MA Massachusetts,MI Michigan,MN Minnesota,MS Mississippi,MO Missouri,MT Montana,NE Nebraska,NV Nevada,NH New Hampshire,NJ New Jersey,NM New Mexico,NY New York,NC North Carolina,ND North Dakota,OH Ohio,OK Oklahoma,OR Oregon,PA Pennsylvania,RI Rhode Island,SC South Carolina,SD South Dakota,TN Tennessee,TX Texas,UT Utah,VT Vermont,VA Virginia,WA Washington,WV West Virginia,WI Wisconsin,WY Wyoming'.split(',');
  var CONSENT = 'Yes, email me about my options. I can unsubscribe anytime.', slug = P.slice(1), t0 = Date.now();
  var css = '#tru-of#tru-of{max-width:1040px;margin:28px auto;padding:28px;background:#fff;border:1px solid #d5dee9;border-top:5px solid #D4A24A;border-radius:14px;box-shadow:0 8px 22px rgba(16,56,96,.1);color:#1b2a3d;font-family:Roboto,-apple-system,"Segoe UI",Arial,sans-serif;text-align:left}#tru-of#tru-of *{box-sizing:border-box;font-family:inherit;letter-spacing:normal}' +
    '#tru-of#tru-of h2{font-size:28px!important;line-height:1.2!important;font-weight:900!important;color:#103860!important;margin:0 0 6px!important;padding:0!important;border:0!important;text-align:left!important;outline:0!important}#tru-of#tru-of h2::before,#tru-of#tru-of h2::after{display:none!important}' +
    '#tru-of#tru-of p{font-size:16px;line-height:1.5;margin:0 0 18px;max-width:none;color:#3b4a5c}#tru-of#tru-of fieldset{border:0;margin:0 0 18px;padding:0;min-width:0}#tru-of#tru-of legend,#tru-of#tru-of label.l{display:block;font-size:15px;font-weight:700;color:#1b2a3d;margin:0 0 7px;padding:0;border:0;width:auto;float:none}' +
    '#tru-of#tru-of .o{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}#tru-of#tru-of .o label{position:relative;display:flex;align-items:center;justify-content:center;text-align:center;min-height:58px;margin:0;padding:10px;border:2px solid #b9c6d5;border-radius:10px;font-size:15px;font-weight:700;line-height:1.25;color:#103860;cursor:pointer;background:#fff}' +
    '#tru-of#tru-of .o input{position:absolute;opacity:0;width:1px;height:1px;min-height:0;margin:0}#tru-of#tru-of .o label:has(input:checked){background:#103860;border-color:#103860;color:#fff}#tru-of#tru-of .o label:has(input:focus-visible){outline:3px solid #D4A24A;outline-offset:2px}' +
    '#tru-of#tru-of .g{display:grid;grid-template-columns:1fr 1fr;gap:14px 16px}#tru-of#tru-of .g input,#tru-of#tru-of select{display:block;width:100%;height:auto;min-height:48px;margin:0;padding:10px 12px;border:1px solid #7f8fa2;border-radius:8px;background:#fff;color:#1b2a3d;font-size:16px;line-height:1.4}' +
    '#tru-of#tru-of .g input:focus-visible,#tru-of#tru-of select:focus-visible,#tru-of#tru-of button:focus-visible,#tru-of#tru-of .c input:focus-visible{outline:3px solid #D4A24A;outline-offset:1px}#tru-of#tru-of .c{display:flex;gap:10px;align-items:flex-start;margin:16px 0 0;font-size:15px;font-weight:400;line-height:1.45;cursor:pointer;color:#1b2a3d}#tru-of#tru-of .c input{flex:none;width:20px;height:20px;margin:1px 0 0}' +
    '#tru-of#tru-of .hp{position:absolute!important;left:-9999px!important;width:1px;height:1px;overflow:hidden}#tru-of#tru-of button{display:inline-block;margin:18px 0 0;padding:15px 32px;border:0;border-radius:10px;background:#103860;color:#fff;font-size:17px;font-weight:900;cursor:pointer}#tru-of#tru-of button[disabled]{opacity:.6}' +
    '#tru-of#tru-of .m{margin:14px 0 0;padding:12px 14px;border-radius:8px;font-weight:700;background:#fdecec;color:#9b1c1c}#tru-of#tru-of .m a{color:inherit;text-decoration:underline}#tru-of#tru-of p.f{font-size:12.5px;color:#51606f;margin:16px 0 0;max-width:none}' +
    '#tru-of#tru-of a.b{display:inline-block;padding:15px 28px;border-radius:10px;background:#103860;color:#fff!important;font-weight:900;font-size:17px;text-decoration:none}' +
    '@media(max-width:760px){#tru-of#tru-of{margin:20px 10px;padding:20px 16px}#tru-of#tru-of .o{grid-template-columns:1fr 1fr}#tru-of#tru-of .g{grid-template-columns:1fr}#tru-of#tru-of h2{font-size:23px!important}#tru-of#tru-of button,#tru-of#tru-of a.b{width:100%;text-align:center}}';
  function id() { return (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : 'of-' + Date.now() + '-' + Math.random().toString(36).slice(2, 10); }
  function build() {
    var s = document.createElement('section'), sid = id(); s.id = 'tru-of'; s.className = 'tru-fb tru-open'; s.setAttribute('aria-labelledby', 'tru-of-h');
    s.innerHTML = '<h2 id="tru-of-h">' + T.h + '</h2><p>' + T.p + '</p>' +
      '<form novalidate><fieldset><legend>' + T.q + '</legend><div class="o">' + T.g.map(function (g) { return '<label><input type="radio" name="goal" value="' + g[0] + '">' + g[1] + '</label>'; }).join('') + '</div></fieldset><div class="g">' +
      '<div><label class="l" for="of-s">' + T.st + '</label><select id="of-s" name="state"><option value="">Choose a state</option>' + ST.map(function (x) { return '<option value="' + x.slice(0, 2) + '">' + x.slice(3) + '</option>'; }).join('') + '</select></div>' +
      '<div><label class="l" for="of-n">Full name</label><input id="of-n" class="ph-no-capture" name="name" autocomplete="name" maxlength="120"></div>' +
      '<div><label class="l" for="of-e">Email</label><input id="of-e" class="ph-no-capture" type="email" name="email" autocomplete="email" maxlength="160"></div>' +
      '<div><label class="l" for="of-p">Phone</label><input id="of-p" class="ph-no-capture" type="tel" name="phone" autocomplete="tel" maxlength="30"></div></div>' +
      '<label class="c"><input type="checkbox" name="email_ok"><span>' + CONSENT + '</span></label>' +
      '<div class="hp" aria-hidden="true"><label for="of-w">Leave this blank</label><input id="of-w" name="company_site" tabindex="-1" autocomplete="off"></div>' +
      '<button type="submit" data-tru-cta="options-form-' + slug + '">See My Options</button><div role="status" aria-live="polite"></div></form>' +
      '<p class="f">By sending this, you ask our team to call you at this number about your request. The email box is optional. Please don\'t send Social Security or account numbers. This is not a loan application or a commitment to lend, and not every program is offered in every state. Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781, 524 Main St, Hazard, KY 41701 | Equal Housing Lender</p>';
    var f = s.querySelector('form'), st = s.querySelector('[role=status]'), b = f.querySelector('button');
    function err(h, el) { st.innerHTML = '<div class="m">' + h + '</div>'; if (el && el.focus) el.focus(); }
    function done() {
      s.innerHTML = '<h2 id="tru-of-h" tabindex="-1">Thanks. We have your request.</h2><p>Chris Morrow or Alan Platt will call you. Rather pick the time yourself? Book a free call, on Zoom or by phone.</p><a class="b" data-tru-cta="options-form-book-' + slug + '" href="https://oncehub.com/TRUwithDanFrio?utm_source=website&utm_medium=form&utm_campaign=options-form">Book my free call</a>';
      s.querySelector('h2').focus({ preventScroll: true });
    }
    f.addEventListener('submit', function (e) {
      e.preventDefault(); e.stopPropagation(); st.innerHTML = '';
      var v = function (n) { return (f.elements[n].value || '').trim(); }, goal = (f.querySelector('[name=goal]:checked') || {}).value;
      if (!goal) return err('Please choose one of the four answers first.', f.querySelector('[name=goal]'));
      if (!v('state')) return err('Please choose a state.', f.elements.state);
      if (!v('name')) return err('Please enter your name.', f.elements.name);
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('email'))) return err('Please check your email address.', f.elements.email);
      if (v('phone').replace(/\D/g, '').replace(/^1/, '').length !== 10) return err('Please enter a 10-digit phone number.', f.elements.phone);
      b.disabled = true; b.textContent = 'Sending...';
      fetch(URL_, { method: 'POST', headers: { 'Content-Type': 'application/json', apikey: KEY }, body: JSON.stringify({ submission_id: sid, goal: goal, state: v('state'), name: v('name'), email: v('email'), phone: v('phone'), email_consent: f.elements.email_ok.checked, consent_text: CONSENT, page_url: location.origin + P, company_site: v('company_site'), ms: Date.now() - t0 }) })
        .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j.ok) throw new Error('failed'); }); })
        .then(function () { try { if (window.posthog && posthog.capture) posthog.capture('options_form_sent', { page: P, goal: goal }); } catch (x) {} done(); })
        .catch(function () { b.disabled = false; b.textContent = 'See My Options'; err('That didn\'t go through. Please try again, or call <a href="tel:+18447755626">844-775-5626</a>.'); });
    });
    return s;
  }
  function place() {
    if (document.getElementById('tru-of')) return true;
    var h = [].filter.call(document.querySelectorAll('h2'), function (x) { return c.before.test(x.textContent.trim()) && x.getClientRects().length; })[0];
    if (!h) return false;
    var at = h.closest('.eqh-cta') || h.closest('#tru-hec > *, section') || h, t = document.createElement('style'); t.textContent = css; document.head.appendChild(t);
    if (at.contains(document.querySelector('h1'))) at = h;
    at.parentNode.insertBefore(build(), at); return true;
  }
  function go() { var n = 0; (function tick() { if (!place() && n++ < 40) setTimeout(tick, 250); })(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
