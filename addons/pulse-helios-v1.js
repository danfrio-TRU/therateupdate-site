/* TRU PULSE HELIOS v1 (Dec 23, 2026) - /tru-pulse-survey only.
   When the survey sends its answers to the Zapier hook (unchanged), the same answers are also
   sent to Helios (crm.therateupdate.com/api/public/pulse-survey). Fire-and-forget: a Helios
   problem never blocks or changes the Zapier send or what the visitor sees.
   Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truPulseHelios) return;
  window.__truPulseHelios = 1;
  var HELIOS = 'https://crm.therateupdate.com/api/public/pulse-survey';
  var ZAP = 'hooks.zapier.com/hooks/catch/19064832/4rrt37d';
  var KEEP = ['survey_month', 'zip', 'age_band', 'own_rent', 'buy_12mo', 'refi_heloc', 'bills_yoy',
    'prices_next12', 'fin_now', 'fin_next', 'job_security', 'pay_yoy', 'buy_time', 'local_prices',
    'magic_rate', 'rate_6mo', 'ins_tax', 'help', 'help_when', 'utm_source', 'utm_medium',
    'utm_campaign', 'src', 'first_name', 'last_name', 'email', 'phone', 'email_consent_text', 'website'];
  var YES = /^(yes|y|true|on|1|checked)$/i;

  function toParams(body) {
    try {
      if (body instanceof URLSearchParams) return body;
      if (typeof body === 'string') return new URLSearchParams(body);
      if (window.FormData && body instanceof FormData) return new URLSearchParams(body);
    } catch (e) {}
    return null;
  }

  function build(src) {
    var out = new URLSearchParams();
    KEEP.forEach(function (k) {
      var v = src.getAll(k).filter(function (x) { return x !== ''; });
      if (v.length) out.set(k, v.join(', ').slice(0, k === 'help' ? 500 : 1500));
    });
    var em = src.get('ok_to_email') || src.get('email_consent') || '';
    var sm = src.get('ok_to_call_or_text') || src.get('sms_consent') || '';
    out.set('email_consent', YES.test(String(em).trim()) ? 'true' : 'false');
    out.set('sms_consent', YES.test(String(sm).trim()) ? 'true' : 'false');
    var st = src.get('contact_consent_text') || src.get('sms_consent_text');
    if (st) out.set('sms_consent_text', st.slice(0, 1500));
    out.set('page_url', (src.get('form_url') || location.href).slice(0, 500));
    if (!out.get('website')) out.delete('website');
    return out;
  }

  function send(params) {
    try {
      return fetch0(HELIOS, { method: 'POST', body: params, keepalive: true, mode: 'cors', credentials: 'omit' })
        .then(function (r) { return r.text().then(function (t) { window.__truPulseHeliosLast = { status: r.status, body: t }; return window.__truPulseHeliosLast; }); })
        .catch(function (e) { window.__truPulseHeliosLast = { error: String(e) }; return window.__truPulseHeliosLast; });
    } catch (e) { return Promise.resolve({ error: String(e) }); }
  }

  var fetch0 = window.fetch.bind(window);
  window.fetch = function (input, init) {
    try {
      var url = typeof input === 'string' ? input : (input && input.url) || '';
      if (url.indexOf(ZAP) > -1 && init && init.body) {
        var p = toParams(init.body);
        if (p) send(build(p));
      }
    } catch (e) {}
    return fetch0(input, init);
  };
  /* for checks: window.truPulseHeliosPreview(params) shows what would be sent, without sending */
  window.truPulseHeliosPreview = function (p) { return build(toParams(p)).toString(); };
})();
