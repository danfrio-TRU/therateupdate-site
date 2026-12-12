/* TRU FREE CONSULT v1 (Dec 12, 2026) - /free-consultation only. Dan's own version of the Accelerated Strategies
 "free virtual class" page: a one-on-one Wealth Builder consultation landing page with Dan's photo. Every CTA goes to
 Alan Platt's OnceHub booking page ("Schedule your FREE One-on-One Consultation").
 Written for a bank's page: the Wealth Builder replaces your mortgage with a first-lien HELOC (it IS a refinance, variable
 rate), payoff times are illustrations, no "banks manipulate" language, PBT Bancorp disclosures and Kentucky address.
 The LenderHomePage page body (copied from /no-closing-cost-mortgage) is hidden; header, menu and footer stay.
 The page is on the TRU_NOINDEX list (landing page for YouTube/social traffic; /wealth-builder is the page for Google).
 Clicks tagged data-tru-cta fc-book-<place>. Undo: point the loader back at the previous version.
 Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  var P = location.pathname.replace(/\/+$/, '');
  if (P !== '/free-consultation' || window.__truFC) return; window.__truFC = true;
  var BOOK = 'https://go.oncehub.com/pbtb-wealth-builder'; /* Dec 12: Alan's Wealth Builder booking page (program-specific link) */
  var PHOTO = 'https://d2vfmc14ehtaht.cloudfront.net/1a8007e60e0d27a133/10c57cf93a7fe25f5eafc9e04d3cc1cb8203bc8c.jpg';
  document.documentElement.classList.remove('tru-strip');
  var css = [
    'a.tru5-strip,.section-banner-inner{display:none!important}body{padding-top:0!important}',
    'body.tru-fc-on section.is-section,body.tru-fc-on #tru-p4-end{display:none!important}',
    '#tru-fc{font-family:Roboto,-apple-system,"Segoe UI",Arial,sans-serif;color:#13233a;background:#fff}',
    '#tru-fc *{box-sizing:border-box}',
    '#tru-fc .w{max-width:1120px;margin:0 auto;padding:0 18px}',
    '#tru-fc .sec{padding:46px 0}',
    '#tru-fc .alt{background:#f4f7fb}',
    '#tru-fc .navy{background:#0f2a4a;color:#fff}',
    '#tru-fc .pill{display:inline-block;background:#e8f5ee;color:#13804a;border:1px solid #bfe3cd;font-size:13px;font-weight:800;letter-spacing:.08em;padding:7px 14px;border-radius:999px}',
    '#tru-fc h1{font-size:46px!important;line-height:1.12!important;font-weight:900!important;color:#0f2a4a!important;margin:16px 0 14px!important;text-align:center}',
    '#tru-fc h1 em{font-style:normal;color:#13804a}',
    '#tru-fc .chk{list-style:none;padding:0;margin:0 auto 6px;max-width:760px;text-align:center}',
    '#tru-fc .chk li{font-size:19px;font-weight:600;margin:6px 0;color:#2b3b52}',
    '#tru-fc .chk li:before{content:"\\2713";color:#13804a;font-weight:900;margin-right:8px}',
    '#tru-fc h2{font-size:32px!important;font-weight:900!important;color:#0f2a4a!important;margin:0 0 8px!important;text-align:center;line-height:1.2!important}',
    '#tru-fc .navy h2{color:#fff!important}',
    '#tru-fc .eye{display:block;text-align:center;font-size:13px;font-weight:800;letter-spacing:.1em;color:#13804a;margin-bottom:6px}',
    '#tru-fc .navy .eye{color:#e0b445}',
    '#tru-fc .lead{text-align:center;font-size:17px;color:#4a5a70;max-width:760px;margin:0 auto 22px}',
    '#tru-fc .navy .lead{color:#cfdbea}',
    '#tru-fc .cta{display:block;width:100%;max-width:560px;margin:22px auto 0;text-align:center;text-decoration:none!important;background:#13804a;color:#fff!important;border-radius:999px;padding:18px 24px;box-shadow:0 10px 24px rgba(19,128,74,.35);transition:transform .15s}',
    '#tru-fc .cta:hover{transform:translateY(-2px)}',
    '#tru-fc .cta b{display:block;font-size:24px;font-weight:900;line-height:1.2}',
    '#tru-fc .cta span{display:block;font-size:15px;font-weight:600;color:#dff1e6;margin-top:4px}',
    '#tru-fc .hero{display:grid;grid-template-columns:1.25fr .9fr;gap:34px;align-items:center;margin-top:26px}',
    '#tru-fc .get h3{font-size:22px!important;font-weight:800!important;margin:0 0 4px!important;color:#0f2a4a!important}',
    '#tru-fc .get p{margin:0 0 18px;font-size:16.5px;line-height:1.55;color:#4a5a70}',
    '#tru-fc .get .i{display:flex;gap:12px}#tru-fc .get .i:before{content:"\\2713";color:#13804a;font-weight:900;font-size:22px;line-height:1.1}',
    '#tru-fc .card{background:#fff;border-radius:18px;box-shadow:0 14px 34px rgba(15,42,74,.18);overflow:hidden;text-align:center}',
    '#tru-fc .card img{display:block;width:100%;aspect-ratio:1/1;object-fit:cover}',
    '#tru-fc .card .n{padding:14px 12px 16px}',
    '#tru-fc .card b{display:block;font-size:22px;font-weight:900;color:#0f2a4a}',
    '#tru-fc .card small{display:block;font-size:14.5px;color:#4a5a70;margin-top:2px}',
    '#tru-fc .stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;text-align:center}',
    '#tru-fc .stats div{background:#fff;border-radius:14px;padding:18px 10px;box-shadow:0 2px 10px rgba(15,42,74,.08)}',
    '#tru-fc .stats b{display:block;font-size:30px;font-weight:900;color:#0f2a4a}',
    '#tru-fc .stats span{font-size:14px;color:#4a5a70}',
    '#tru-fc .press{text-align:center;margin-top:18px;font-size:14px;color:#5a6b80}',
    '#tru-fc .press b{font-family:Georgia,serif;font-size:19px;color:#0f2a4a;margin:0 12px;white-space:nowrap}',
    '#tru-fc .math{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;max-width:900px;margin:0 auto}',
    '#tru-fc .math div{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.18);border-radius:14px;padding:18px;text-align:center}',
    '#tru-fc .math small{display:block;font-size:12.5px;letter-spacing:.08em;font-weight:800;color:#e0b445}',
    '#tru-fc .math b{display:block;font-size:34px;font-weight:900;margin:6px 0 2px}',
    '#tru-fc .math span{font-size:14px;color:#cfdbea}',
    '#tru-fc .navy .fine{color:#aebdd0;text-align:center;font-size:13px;max-width:760px;margin:14px auto 0}',
    '#tru-fc .navy a.lk{color:#f3d28d!important;font-weight:700}',
    '#tru-fc .q3{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}',
    '#tru-fc .q3 div{background:#fff;border-radius:14px;padding:20px;box-shadow:0 2px 10px rgba(15,42,74,.08)}',
    '#tru-fc .q3 i{font-style:normal;display:inline-flex;width:34px;height:34px;border-radius:50%;background:#0f2a4a;color:#e0b445;font-weight:900;align-items:center;justify-content:center;margin-bottom:8px}',
    '#tru-fc .q3 b{display:block;font-size:18px;color:#0f2a4a;margin-bottom:4px}',
    '#tru-fc .q3 p{margin:0;color:#4a5a70;font-size:15.5px;line-height:1.5}',
    '#tru-fc .learn{max-width:780px;margin:0 auto;counter-reset:l}',
    '#tru-fc .learn p{position:relative;padding-left:52px;font-size:17px;line-height:1.55;margin:0 0 16px;color:#2b3b52}',
    '#tru-fc .learn p:before{counter-increment:l;content:counter(l);position:absolute;left:0;top:0;width:36px;height:36px;border-radius:50%;background:#e0b445;color:#0f2a4a;font-weight:900;display:flex;align-items:center;justify-content:center}',
    '#tru-fc .fit{display:grid;grid-template-columns:1fr 1fr;gap:16px;max-width:960px;margin:0 auto}',
    '#tru-fc .fit div{border-radius:14px;padding:20px 22px}',
    '#tru-fc .fit .y{background:#e8f5ee;border:1px solid #bfe3cd}#tru-fc .fit .n{background:#fdecec;border:1px solid #f3c4c4}',
    '#tru-fc .fit b{display:block;font-size:19px;margin-bottom:8px;color:#0f2a4a}',
    '#tru-fc .fit ul{margin:0;padding-left:20px}#tru-fc .fit li{margin:6px 0;font-size:15.5px;color:#2b3b52}',
    '#tru-fc .meet{display:grid;grid-template-columns:260px 1fr;gap:28px;align-items:center;max-width:900px;margin:0 auto}',
    '#tru-fc .meet img{width:100%;border-radius:16px;box-shadow:0 10px 24px rgba(15,42,74,.18)}',
    '#tru-fc .meet h3{font-size:24px!important;font-weight:900!important;margin:0 0 6px!important;color:#0f2a4a!important}',
    '#tru-fc .meet p{font-size:16.5px;line-height:1.6;color:#2b3b52;margin:0 0 10px}',
    '#tru-fc details{max-width:820px;margin:0 auto;border-top:1px solid #d8e0ea}#tru-fc details:last-of-type{border-bottom:1px solid #d8e0ea}',
    '#tru-fc summary{cursor:pointer;list-style:none;padding:16px 4px;font-size:18px;font-weight:800;color:#0f2a4a;display:flex;justify-content:space-between;gap:12px}',
    '#tru-fc summary::-webkit-details-marker{display:none}#tru-fc summary:after{content:"+";color:#b07d14;font-size:24px}#tru-fc details[open] summary:after{content:"\\2212"}',
    '#tru-fc details p{margin:0 4px 16px;font-size:16px;line-height:1.6;color:#2b3b52}',
    '#tru-fc .disc{font-size:12.5px;line-height:1.55;color:#5a6b80;text-align:center;max-width:900px;margin:0 auto}',
    '@media(max-width:860px){#tru-fc h1{font-size:32px!important}#tru-fc h2{font-size:25px!important}#tru-fc .hero,#tru-fc .meet,#tru-fc .fit{grid-template-columns:1fr}#tru-fc .stats,#tru-fc .math,#tru-fc .q3{grid-template-columns:1fr 1fr}#tru-fc .q3{grid-template-columns:1fr}#tru-fc .cta b{font-size:20px}#tru-fc .chk li{font-size:16.5px}#tru-fc .meet img{max-width:260px;margin:0 auto}}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'tru-fc-css'; st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  function cta(place, big, sub) {
    return '<a class="cta" href="' + BOOK + '" target="_blank" rel="noopener" data-tru-cta="fc-book-' + place + '"><b>' + big + ' →</b><span>' + sub + '</span></a>';
  }
  var FREE = 'Free · One-on-one with Dan’s team · No obligation, no credit pull';
  var HTML =
  '<div class="sec"><div class="w" style="text-align:center">' +
    '<span class="pill">FREE ONE-ON-ONE CONSULTATION FOR HOMEOWNERS</span>' +
    '<h1>Could You Pay Off Your Mortgage in <em>Under 10 Years</em>?</h1>' +
    '<ul class="chk"><li>Your paycheck works against your balance every day, not once a month</li><li>See it with YOUR numbers before you decide anything</li></ul>' +
    cta('hero', 'YES! Schedule My FREE One-on-One Consultation', FREE) +
    '<div class="hero">' +
      '<div class="get" style="text-align:left"><span class="eye" style="text-align:left">WHAT YOU’LL GET</span>' +
        '<div class="i"><div><h3>Your real payoff date</h3><p>Your advisor runs your balance, income and spending, plus your car, card and student loan debt, through the Wealth Builder math. You see the year your home could be paid off.</p></div></div>' +
        '<div class="i"><div><h3>A side-by-side comparison</h3><p>Your current mortgage vs. extra payments vs. the Wealth Builder first-lien HELOC, so you can see what actually changes and what doesn’t.</p></div></div>' +
        '<div class="i"><div><h3>A straight answer on fit</h3><p>Some homeowners should do this. Some should skip it. You’ll know which one you are, and why, before anything goes further.</p></div></div>' +
      '</div>' +
      '<div class="card"><img src="' + PHOTO + '" alt="Dan Frio, Mortgage Advisor, NMLS #246527" loading="eager"><div class="n"><b>Dan Frio</b><small>Mortgage Advisor · NMLS #246527 · PBT Bancorp</small></div></div>' +
    '</div>' +
  '</div></div>' +

  '<div class="sec alt"><div class="w">' +
    '<div class="stats"><div><b>38</b><span>Years in mortgage lending</span></div><div><b>30+</b><span>Lenders compared</span></div><div><b>1</b><span>Application, one credit pull</span></div><div><b>40K+</b><span>YouTube subscribers</span></div></div>' +
    '<p class="press">As seen on <b>NewsNation</b><b>Yahoo Finance</b><b>Homes.com</b><b>The Hill</b></p>' +
    cta('proof', 'Schedule My FREE Consultation', FREE) +
  '</div></div>' +

  '<div class="sec navy"><div class="w">' +
    '<span class="eye">AN ILLUSTRATION OF THE MATH</span><h2>Here’s What the Numbers Can Look Like</h2>' +
    '<p class="lead">A $200,000 mortgage, $6,600 a month take-home pay, $4,100 a month spending. That leaves $2,500 a month working against the balance.</p>' +
    '<div class="math"><div><small>STANDARD 30-YEAR</small><b>30 yrs</b><span>Payoff on schedule</span></div><div><small>WEALTH BUILDER</small><b>9.0 yrs</b><span>With $2,500/mo against the balance</span></div><div><small>YOUR NUMBERS</small><b>?</b><span><a class="lk" href="/wealth-builder#wb3-run" data-tru-cta="fc-run">Run them in 30 seconds</a></span></div></div>' +
    '<p class="fine">Illustration only, using a 6.99% demo rate. Not a quote or a commitment to lend. Wealth Builder rates are variable and your results depend on your rate, income, spending, credit and equity. Extra payments on a regular mortgage also shorten the payoff; your advisor will show you the difference on your call.</p>' +
    cta('math', 'YES! Show Me My Numbers', FREE) +
  '</div></div>' +

  '<div class="sec"><div class="w">' +
    '<span class="eye">THE RETIREMENT-MORTGAGE COLLISION</span><h2>Will Your Mortgage Outlive Your Career?</h2>' +
    '<p class="lead">You can earn well, pay on time every month, and still watch retirement get closer while your payoff date stays years past it. That’s not a lack of effort. It’s a timeline problem, and timelines can be checked.</p>' +
    '<div class="q3"><div><i>1</i><b>Your retirement horizon</b><p>How many working years do you have before you want the option to retire?</p></div><div><i>2</i><b>Your mortgage horizon</b><p>How many years are left on your current mortgage schedule?</p></div><div><i>3</i><b>Your remaining interest</b><p>How much interest does your current schedule still have you paying?</p></div></div>' +
    '<p class="lead" style="margin-top:20px"><b>If your payoff date comes after your retirement date, the math deserves a second look.</b></p>' +
  '</div></div>' +

  '<div class="sec alt"><div class="w">' +
    '<span class="eye">ON YOUR CALL</span><h2>What We’ll Cover</h2>' +
    '<div class="learn"><p>Why a standard 30-year schedule can keep your mortgage around longer than your career.</p><p>How the Wealth Builder first-lien HELOC puts your paycheck against your balance every day, and what your payoff date could be with your numbers.</p><p>The questions to ask before you decide: variable rate, discipline, equity, and whether extra payments on your current loan would do the job instead.</p></div>' +
    cta('learn', 'YES! Schedule My FREE Consultation', FREE) +
  '</div></div>' +

  '<div class="sec"><div class="w">' +
    '<span class="eye">STRAIGHT TALK</span><h2>Is This Right for You?</h2><p class="lead">This is a mortgage conversation with a licensed advisor, not a get-rich-quick pitch.</p>' +
    '<div class="fit"><div class="y"><b>✓ A good fit if you…</b><ul><li>Own your home and still have years left on your mortgage</li><li>Have money left over after your bills each month</li><li>Want to be mortgage-free before retirement</li><li>Want to see the math before you make a decision</li></ul></div>' +
    '<div class="n"><b>✗ Probably not if you…</b><ul><li>Spend everything you bring home each month</li><li>Need a payment that can never change (Wealth Builder rates are variable)</li><li>Have credit well under 700 or little equity in your home</li><li>Are looking for a guaranteed result</li></ul></div></div>' +
  '</div></div>' +

  '<div class="sec alt"><div class="w">' +
    '<span class="eye">MEET YOUR ADVISOR</span><h2>Real Person. 38 Years of Mortgage Experience.</h2>' +
    '<div class="meet" style="margin-top:18px"><img src="' + PHOTO + '" alt="Dan Frio"><div><h3>Dan Frio, Mortgage Advisor</h3>' +
    '<p>Dan has been in mortgage lending since 1989. He hosts The Rate Update on YouTube, where he breaks down rates, the housing market and strategies like the Wealth Builder in plain English, and he has been interviewed by NewsNation, Yahoo Finance, Homes.com and The Hill.</p>' +
    '<p>On your call, Dan’s team works your actual numbers, compares 30+ lenders, and tells you straight whether the Wealth Builder fits, or whether something simpler would serve you better.</p></div></div>' +
  '</div></div>' +

  '<div class="sec"><div class="w">' +
    '<span class="eye">WHAT’S THE CATCH?</span><h2>Questions Homeowners Ask</h2>' +
    '<details><summary>Does under 10 years sound too good to be true?</summary><p>It depends on your numbers. The payoff comes from putting the money you have left each month against your balance every day. If little is left over, the payoff is slower. That’s exactly what the consultation shows you. Results vary and no payoff date is guaranteed.</p></details>' +
    '<details><summary>Is the Wealth Builder a refinance?</summary><p>Yes. It replaces your current mortgage with a first-lien home equity line of credit (HELOC). The rate is variable, and it’s subject to credit approval, income and equity requirements.</p></details>' +
    '<details><summary>Why not just make extra payments on my mortgage?</summary><p>Extra payments work too, and your advisor will show you that side by side. The difference is how your cash flows: with a first-lien HELOC, your paycheck lowers the balance the day it lands, and the money stays available when you need it.</p></details>' +
    '<details><summary>Who will I be talking to?</summary><p>A licensed mortgage advisor on Dan’s team at PBT Bancorp. Mortgage products are originated by PBT Bancorp, NMLS #257781.</p></details>' +
    '<details><summary>Does booking the call affect my credit?</summary><p>No. The consultation is free, there’s no obligation, and no credit is pulled to talk through your numbers.</p></details>' +
  '</div></div>' +

  '<div class="sec navy"><div class="w" style="text-align:center">' +
    '<span class="eye">YOUR MORTGAGE KEEPS MOVING ON ITS CURRENT SCHEDULE</span><h2>Waiting Another Year Won’t Shorten It</h2>' +
    '<p class="lead">See your numbers now, then decide for yourself whether the Wealth Builder deserves a closer look.</p>' +
    cta('final', 'YES! Schedule My FREE One-on-One Consultation', FREE) +
    '<p class="fine">Rather call? <a class="lk" href="tel:8447755626" data-tru-cta="fc-call">(844) 775-LOAN</a> · Prefer to watch first? <a class="lk" href="/wealth-builder#wb3-watch" data-tru-cta="fc-watch">See how it works (17 min)</a></p>' +
  '</div></div>' +

  '<div class="sec" style="padding:26px 0"><div class="w"><p class="disc">Dan Frio | NMLS #246527 | PBT Bancorp | NMLS #257781 | 524 Main St, Hazard, KY 41701 | Equal Housing Lender. Mortgage products are originated by PBT Bancorp, NMLS #257781. The Wealth Builder is a first-lien home equity line of credit with a variable rate; rates, terms and availability vary and are subject to change. All loans are subject to credit approval, underwriting guidelines and property eligibility. Not all borrowers will qualify. Payoff examples are illustrations, not guarantees or quotes; your results depend on your rate, income, spending, credit, equity and how you manage the account.</p></div></div>';

  function build() {
    if (document.getElementById('tru-fc')) return true;
    var footer = document.querySelector('footer'); if (!footer || !document.body) return false;
    var wrap = document.createElement('div'); wrap.id = 'tru-fc'; wrap.innerHTML = HTML;
    footer.parentNode.insertBefore(wrap, footer);
    document.body.classList.add('tru-fc-on');
    // the page's real H1 is ours; any H1 left in the hidden copied sections stays hidden
    return true;
  }
  var n = 0; (function poll() { if (build() || ++n > 60) return; setTimeout(poll, 100); })();
  document.addEventListener('DOMContentLoaded', build);
})();
