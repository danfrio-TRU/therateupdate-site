/* HOMEOWNER PATH v6 (Dec 13, 2026): /heloc program details now live on the page (no trips to the Home Equity app); new Land Loan and New Construction cards; every tru-equity-compass link sitewide (menus, footer, cards) goes to the matching /heloc section; submit-a-scenario goes to the HELOC booking page.
   TRU HOMEOWNER PATH v5 (Dec 13, 2026; v5: rate-and-term guide now sits right before the FAQ inside the page (it had landed above the H1); homepage 'I own a home' card lists the same 4 goals as /homeowners - Wealth Builder, lower my rate / fixed, cash out, HELOC options; v4: v4: one visible Illinois line (same for every visitor, Google-safe) under the Wealth Builder on /heloc and in the /homeowners panel note, pointing IL homeowners to the 2nd-Lien HELOC, HELOC Express and 5-Day HELOC; v3: v3: Wealth Builder state note on /heloc matches /wealth-builder - not available in IL, NY or HI; in TX second homes and investment properties only; v2: v2: the /homeowners goal panel goes after the hero's lead line so the navy header stays whole) - Dan: "go in as a homeowner looking to refinance - make sure they know about Wealth Builder,
   then all their options: rate and term to a fixed rate, then cash out, then all their HELOC options - simple, easy to navigate,
   optimized for Google." Clients never leave the site.
   1) /homeowners       "What do you want to do?" panel right under the H1: Wealth Builder (#1) | Lower my rate / fixed | Cash out | HELOC options
   2) /refinance-rates  rate-and-term guide (#tru-rt) above its FAQ; /home-refinance (duplicate of it; /refinance forwards there) now forwards here
   3) /cash-out-refinance  new page: requirements by loan type, cash-out estimator, cash-out vs HELOC, FAQ + schema
   4) /heloc            new page: every TRU home equity program on one page (Wealth Builder first), chooser, comparison, FAQ + schema
   5) "I Own a Home" menu rebuilt in that order; links to the HELOC app's program list now go to /heloc.
   Figures: program limits from Dan's TRU Home Equity program guide (Dec 2026); cash-out rules per Fannie/Freddie/FHA/VA as of Dec 2026.
   Estimates only. PostHog: calculator_used {tool:'cash-out'}. Dan Frio NMLS #246527 | PBT Bancorp NMLS #257781 */
(function () {
  if (window.__truHP) return; window.__truHP = true;
  var P = location.pathname.replace(/\/+$/, '') || '/';
  if (P === '/home-refinance') {
    try { var c = document.createElement('link'); c.rel = 'canonical'; c.href = 'https://www.therateupdate.com/refinance-rates'; (document.head || document.documentElement).appendChild(c); } catch (e) {}
    location.replace('/refinance-rates' + location.search + location.hash); return;
  }
  var UTM = '?utm_source=therateupdate&utm_medium=website&utm_campaign=refinance-heloc&utm_content=';
  var BOOK = 'https://go.oncehub.com/pbtb-refinance-heloc' + UTM;
  var APP = 'https://tru-equity-compass.lovable.app/programs/';
  function money(n) { return '$' + Math.round(n).toLocaleString('en-US'); }
  function track(t) { try { if (window.posthog) posthog.capture('calculator_used', { tool: t }); } catch (e) {} }

  var css = [
    '.tru-hp{font-family:Roboto,-apple-system,"Segoe UI",Arial,sans-serif;color:#13233a}',
    '.tru-hp *{box-sizing:border-box}',
    '.tru-hp .w{max-width:1040px;margin:0 auto;padding:0 18px}',
    '.tru-hp .eye{font-size:12px;font-weight:900;letter-spacing:.12em;color:#13804a;margin:0 0 6px}',
    '.tru-hp h1{font-size:42px!important;line-height:1.12!important;font-weight:900!important;color:#103860!important;margin:8px 0 12px!important;text-align:center}',
    '.tru-hp .lead{text-align:center;font-size:18px;color:#4a5a70;max-width:800px;margin:0 auto 22px;line-height:1.55}',
    '.tru-hp h2{font-size:29px!important;font-weight:900!important;color:#103860!important;margin:0 0 10px!important;line-height:1.2!important}',
    '.tru-hp h3{font-size:19px!important;font-weight:800!important;color:#103860!important;margin:18px 0 6px!important;line-height:1.25!important}',
    '.tru-hp p,.tru-hp li{font-size:16.5px;line-height:1.62;color:#2b3b52}',
    '.tru-hp a{color:#103860;font-weight:700}',
    '.tru-hp .sec{padding:34px 0}.tru-hp .alt{background:#f4f7fb}',
    '.tru-hp .doors{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin:6px 0 10px}',
    '.tru-hp .door{display:block;background:#fff;border:1px solid #dde3ea;border-radius:14px;padding:16px 15px;text-decoration:none!important;box-shadow:0 6px 18px rgba(16,56,96,.07);transition:transform .15s}',
    '.tru-hp .door:hover{transform:translateY(-2px)}',
    '.tru-hp details.more{margin:4px 0 10px;border-top:1px solid #e6ebf1;padding-top:8px}.tru-hp details.more summary{cursor:pointer;font-weight:800;color:#103860;font-size:15px}.tru-hp details.more ul{margin:8px 0 6px 18px;padding:0}.tru-hp details.more li{font-size:14.5px;line-height:1.5;margin:3px 0}.tru-hp details.more .fine{font-size:12.5px;color:#5a6a80;margin:6px 0 0}',
    '.tru-hp .door .n{display:block;font-size:11.5px;font-weight:900;letter-spacing:.1em;color:#13804a;margin-bottom:6px}',
    '.tru-hp .door b{display:block;font-size:18px;color:#103860;line-height:1.25;margin-bottom:6px}',
    '.tru-hp .door span.d{display:block;font-size:14px;color:#4a5a70;line-height:1.45;font-weight:500}',
    '.tru-hp .door span.go{display:block;margin-top:10px;font-size:14px;font-weight:800;color:#103860}',
    '.tru-hp .door.star{background:#103860;border:0}',
    '.tru-hp .door.star .n{color:#D4A24A}.tru-hp .door.star b{color:#fff}.tru-hp .door.star span.d{color:#cfd9e6}.tru-hp .door.star span.go{color:#D4A24A}',
    '.tru-hp .small{font-size:14.5px;color:#4a5a70;text-align:center;margin:8px 0 0}',
    '.tru-hp .quick{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:14px 0 6px}',
    '.tru-hp .q{background:#103860;border-radius:12px;padding:13px 12px;color:#fff}',
    '.tru-hp .q b{display:block;font-size:22px;font-weight:900;color:#fff;line-height:1.1;margin-bottom:4px}',
    '.tru-hp .q span{font-size:13px;line-height:1.35;color:#cfd9e6;display:block}',
    '.tru-hp .tw{overflow-x:auto;margin:10px 0 6px;border:1px solid #dde3ea;border-radius:12px}',
    '.tru-hp table{width:100%;border-collapse:collapse;font-size:15px;background:#fff}',
    '.tru-hp th{background:#103860;color:#fff;text-align:left;padding:10px 12px;font-size:13px;letter-spacing:.04em}',
    '.tru-hp td{padding:10px 12px;border-bottom:1px solid #eef1f5;vertical-align:top}',
    '.tru-hp tr:last-child td{border-bottom:0}.tru-hp td:first-child{font-weight:700;color:#103860}',
    '.tru-hp .feature{display:grid;grid-template-columns:1.3fr 1fr;gap:20px;align-items:center;background:#103860;border-radius:18px;padding:24px;color:#fff;margin:8px 0 22px}',
    '.tru-hp .feature h2{color:#fff!important}.tru-hp .feature p{color:#dbe4ef}.tru-hp .feature .eye{color:#D4A24A}',
    '.tru-hp .feature ul{margin:0;padding-left:18px}.tru-hp .feature li{color:#fff;font-size:15.5px}',
    '.tru-hp .cards{display:grid;grid-template-columns:repeat(2,1fr);gap:14px;margin:12px 0}',
    '.tru-hp .card{background:#fff;border:1px solid #dde3ea;border-radius:14px;padding:18px;box-shadow:0 6px 18px rgba(16,56,96,.06)}',
    '.tru-hp .card h3{margin-top:0!important}',
    '.tru-hp .card .facts{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 10px}',
    '.tru-hp .card .facts span{background:#eef3f9;color:#103860;font-size:13px;font-weight:800;padding:5px 9px;border-radius:999px}',
    '.tru-hp .card .best{font-size:14.5px;color:#13804a;font-weight:700;margin:0 0 10px}',
    '.tru-hp .card .lk{display:flex;flex-wrap:wrap;gap:12px;font-size:14.5px}',
    '.tru-hp .ex{background:#f5f8fb;border:1px solid #dde3ea;border-radius:12px;padding:14px 16px;margin:12px 0}',
    '.tru-hp .tip{background:#eaf6ef;border-left:4px solid #13804a;border-radius:10px;padding:13px 16px;margin:14px 0}',
    '.tru-hp .gold{background:#fff6e3;border-left:4px solid #D4A24A;border-radius:10px;padding:13px 16px;margin:14px 0}',
    '.tru-hp .ctas{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0 8px}',
    '.tru-hp .ctas a{display:inline-block;padding:13px 20px;border-radius:10px;font-weight:800;font-size:15.5px;text-decoration:none!important}',
    '.tru-hp .c1{background:#D4A24A;color:#103860!important}.tru-hp .c2{background:#103860;color:#fff!important}.tru-hp .c3{background:#fff;color:#103860!important;border:2px solid #103860}',
    '.tru-hp .calc{display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:start}',
    '.tru-hp .box{background:#fff;border:1px solid #dde3ea;border-radius:14px;padding:18px}',
    '.tru-hp label{display:block;font-size:14px;font-weight:800;color:#13233a;margin:12px 0 5px}',
    '.tru-hp .in{display:flex;align-items:center;border:1px solid #c9d3df;border-radius:9px;padding:0 10px;height:42px;background:#fff}',
    '.tru-hp .in input,.tru-hp select{border:0;outline:0;width:100%;font-size:16px;font-weight:700;color:#103860;background:transparent;height:40px}',
    '.tru-hp select{border:1px solid #c9d3df;border-radius:9px;padding:0 8px;height:42px}',
    '.tru-hp .res{background:#103860;color:#fff;border-radius:14px;padding:20px}',
    '.tru-hp .res .k{font-size:12px;font-weight:900;letter-spacing:.1em;color:#D4A24A;margin:0}',
    '.tru-hp .res .big{font-size:38px;font-weight:900;color:#fff;margin:4px 0 10px;line-height:1.05}',
    '.tru-hp .res p{color:#dbe4ef;font-size:15px;margin:0 0 6px}',
    '.tru-hp details{background:#fff;border:1px solid #dde3ea;border-radius:12px;padding:12px 16px;margin:8px 0}',
    '.tru-hp summary{font-weight:800;color:#103860;cursor:pointer;font-size:16px}',
    '.tru-hp details p{margin:8px 0 0}',
    '.tru-hp .disc{font-size:12.5px;color:#6a778a;line-height:1.5;margin-top:12px}',
    'body.tru-hp-on section.is-section,body.tru-hp-on #tru-p4-end{display:none!important}',
    '@media(max-width:900px){.tru-hp .doors{grid-template-columns:1fr 1fr}.tru-hp .feature,.tru-hp .calc{grid-template-columns:1fr}.tru-hp .quick{grid-template-columns:1fr 1fr}}',
    '@media(max-width:600px){.tru-hp .doors,.tru-hp .cards{grid-template-columns:1fr}.tru-hp h1{font-size:30px!important}.tru-hp h2{font-size:23px!important}.tru-hp .ctas a{width:100%;text-align:center}}'
  ].join('');
  function addCss() { if (document.getElementById('tru-hp-css')) return; var s = document.createElement('style'); s.id = 'tru-hp-css'; s.textContent = css; document.head.appendChild(s); }

  var DOORS = '<div class="doors">' +
    '<a class="door star" href="/wealth-builder" data-tru-cta="own-door-wb"><span class="n">#1 PROGRAM</span><b>Pay your home off faster</b><span class="d">The Wealth Builder replaces your mortgage with a first-lien line of credit, so your paycheck works against your balance.</span><span class="go">See the Wealth Builder &rarr;</span></a>' +
    '<a class="door" href="/refinance-rates#tru-rt" data-tru-cta="own-door-rt"><span class="n">RATE AND TERM</span><b>Lower my rate or switch to a fixed rate</b><span class="d">Lower your payment, get out of an ARM, or shorten your term. No cash out.</span><span class="go">See refinance rates &rarr;</span></a>' +
    '<a class="door" href="/cash-out-refinance" data-tru-cta="own-door-co"><span class="n">CASH OUT</span><b>Take cash out of my home</b><span class="d">Replace your mortgage with a bigger one and take the difference in cash.</span><span class="go">See cash-out options &rarr;</span></a>' +
    '<a class="door" href="/heloc" data-tru-cta="own-door-heloc"><span class="n">KEEP YOUR RATE</span><b>Open a HELOC or home equity loan</b><span class="d">Keep your first mortgage and borrow against your equity. 8 programs, including 5-day funding.</span><span class="go">See HELOC options &rarr;</span></a></div>';

  function hubDoors() {
    if (P !== '/homeowners' || document.getElementById('tru-hp-doors')) return;
    var h1 = document.querySelector('h1'); if (!h1) return;
    addCss();
    var d = document.createElement('div'); d.id = 'tru-hp-doors'; d.className = 'tru-hp'; d.style.cssText = 'max-width:1040px;margin:14px auto 22px;padding:0 6px';
    d.innerHTML = '<p class="eye" style="text-align:center">WHAT DO YOU WANT TO DO?</p>' + DOORS +
      '<p class="small">Not sure which one? <a href="/homeowner-options" data-tru-cta="own-door-compare">Compare every option side by side</a> &middot; Have an FHA or VA loan? <a href="/fha-refinance">FHA Streamline</a> &middot; <a href="/va-refinance">VA IRRRL</a> &middot; Not ready? <a href="/rate-watch">Set a free rate alert</a></p>' +
      '<p class="small" style="margin-top:4px"><b>In Illinois?</b> The Wealth Builder is not available in IL yet. See the <a href="/heloc#second" data-tru-cta="own-door-il">2nd-Lien HELOC, HELOC Express and 5-Day HELOC</a>.</p>';
    var after = h1.nextElementSibling && /\blead\b/.test(h1.nextElementSibling.className || '') ? h1.nextElementSibling : h1;
    after.parentNode.insertBefore(d, after.nextSibling);
  }

  var RT = '<p class="eye">RATE-AND-TERM REFINANCE</p>' +
    '<h2>Lower Your Rate or Switch to a Fixed Rate</h2>' +
    '<p>A rate-and-term refinance replaces your mortgage with a new one at a better rate, a different term, or a fixed rate instead of an adjustable one, without taking cash out. It is the simplest refinance and usually gets the lowest refinance rates.</p>' +
    '<h3>When a rate-and-term refinance makes sense</h3>' +
    '<ul><li><b>Rates are lower than yours.</b> The old rule of "1% lower" is outdated; what matters is how fast the monthly savings pay back the closing costs. Run the <a href="/mortgage-basics/refinance">break-even calculator</a>.</li>' +
    '<li><b>You have an ARM that is about to adjust.</b> Locking a fixed rate protects your payment from future rate jumps.</li>' +
    '<li><b>You want to pay it off sooner.</b> Moving from 30 years to 20 or 15 years usually lowers the rate and saves a large amount of interest. Or keep your term and look at the <a href="/wealth-builder">Wealth Builder</a>.</li>' +
    '<li><b>You want to drop FHA mortgage insurance.</b> With about 20% equity, refinancing from FHA to conventional removes MIP.</li>' +
    '<li><b>You need to take someone off the loan</b> after a divorce or a change in the household.</li></ul>' +
    '<div class="tw"><table><thead><tr><th>Your loan today</th><th>Fastest way to refinance</th></tr></thead><tbody>' +
    '<tr><td>FHA loan</td><td><a href="/fha-refinance">FHA Streamline</a>: usually no appraisal and no income documents. <a href="/fha-streamline-calculator">Run the streamline calculator</a>.</td></tr>' +
    '<tr><td>VA loan</td><td><a href="/va-refinance">VA IRRRL</a>: a streamlined VA-to-VA refinance, usually with no appraisal.</td></tr>' +
    '<tr><td>Conventional loan</td><td>A conventional rate-and-term refinance, often up to 95% of your home\'s value.</td></tr>' +
    '<tr><td>Adjustable-rate loan</td><td>Refinance into a 30, 20 or 15-year fixed rate before the adjustment.</td></tr></tbody></table></div>' +
    '<div class="gold"><b>Not ready yet?</b> Tell us the rate or payment you are waiting for and <a href="/rate-watch">Rate Watch</a> sends one free alert when it is available. No application, no credit pull.</div>' +
    '<div class="ctas"><a class="c1" href="' + BOOK + 'rate-and-term" target="_blank" rel="noopener" data-bl="homeowners" data-tru-cta="rt-book">Talk to our team about my refinance</a>' +
    '<a class="c2" href="/apply-now" data-tru-cta="rt-apply">Start my refinance application</a>' +
    '<a class="c3" href="/cash-out-refinance" data-tru-cta="rt-cashout">Need cash too? See cash-out options</a></div>';

  function rateTerm() {
    if (P !== '/refinance-rates' || document.getElementById('tru-rt')) return;
    var hs = [].slice.call(document.querySelectorAll('h2')).filter(function (h) { return /refinance rate questions/i.test(h.textContent); });
    var anchor = hs[0]; if (!anchor) return;
    var h1 = document.querySelector('h1'); if (!h1) return;
    var target = anchor;
    while (target.parentElement && !target.parentElement.contains(h1)) target = target.parentElement;
    if (!target.parentElement) return;
    addCss();
    var s = document.createElement('section'); s.id = 'tru-rt'; s.className = 'tru-hp';
    s.innerHTML = '<div class="tru-fb tru-open" style="max-width:900px;margin:30px auto;padding:0 6px">' + RT + '</div>';
    target.parentNode.insertBefore(s, target);
    if (location.hash === '#tru-rt') setTimeout(function () { s.scrollIntoView({ block: 'start' }); }, 300);
  }

  var CO_FAQ = [
    ['How much cash can I get from a cash-out refinance?', 'Most conventional and FHA cash-out refinances let your new loan go up to 80% of your home\'s value. Your cash is that amount minus what you owe now and your closing costs. VA cash-out loans can go higher, usually up to 90% at most lenders.'],
    ['Are cash-out refinance rates higher?', 'Usually a little. Lenders price cash-out loans slightly higher than a plain rate-and-term refinance, and the gap grows at lower credit scores and higher loan-to-value. Shopping 30+ lenders is how we narrow it.'],
    ['Cash-out refinance or HELOC: which is better?', 'If your current mortgage rate is well below today\'s rates, a HELOC or home equity loan usually costs less because you keep your low first-mortgage rate and only pay a higher rate on the new money. If today\'s rate is close to or lower than yours, a cash-out refinance can be simpler with one payment.'],
    ['How long do I need to own my home before a cash-out refinance?', 'For a conventional cash-out, the loan being paid off generally must be at least 12 months old, and you usually need 6 months on title. FHA generally requires 12 months of ownership and on-time payments. VA generally requires 210 days from your first payment.'],
    ['What credit score do I need for a cash-out refinance?', 'Most lenders look for about 620 on conventional and VA cash-out loans. FHA allows 580, though many lenders set a higher floor. Higher scores get better pricing.'],
    ['Are there costs to a cash-out refinance?', 'Yes. Expect normal closing costs, often 2% to 5% of the loan, usually rolled into the new loan. FHA adds a 1.75% upfront mortgage insurance premium; VA adds a funding fee unless you are exempt.']
  ];
  var CO = function () { return '<div class="sec"><div class="w">' +
    '<p class="eye" style="text-align:center">CASH-OUT REFINANCE</p>' +
    '<h1>Cash-Out Refinance: How Much You Can Get, Rates and Requirements</h1>' +
    '<p class="lead">A cash-out refinance replaces your mortgage with a larger one and pays you the difference in cash. Use it to pay off high-interest debt, fund a renovation, or build a cushion. Here is how much you could get and whether it beats a HELOC.</p>' +
    '<div class="quick"><div class="q"><b>80%</b><span>max loan-to-value for most conventional and FHA cash-out loans</span></div><div class="q"><b>90%</b><span>common VA cash-out limit at most lenders</span></div><div class="q"><b>620</b><span>score most lenders want (FHA allows 580)</span></div><div class="q"><b>12 mo</b><span>typical loan age before a conventional cash-out</span></div></div>' +
    '<div class="gold"><b>Want to pay your home off faster, not just pull cash?</b> The <a href="/wealth-builder" data-tru-cta="co-wb">Wealth Builder</a> pays off your mortgage and debts inside one first-lien line of credit, so every deposit lowers your balance.</div>' +
    '</div></div>' +
    '<div class="sec alt"><div class="w"><h2>Cash-Out Refinance Calculator</h2><p>Enter your numbers to estimate the most cash you could take out. Estimates only; your appraisal and lender decide the final amount.</p>' +
    '<div class="calc"><div class="box">' +
    '<label for="co-hv">Home value</label><div class="in"><span>$</span><input id="co-hv" inputmode="numeric" value="450,000"></div>' +
    '<label for="co-bal">What you owe now</label><div class="in"><span>$</span><input id="co-bal" inputmode="numeric" value="250,000"></div>' +
    '<label for="co-ty">Loan type</label><select id="co-ty"><option value="0.8">Conventional (up to 80%)</option><option value="0.8">FHA (up to 80%)</option><option value="0.9">VA (up to 90% at most lenders)</option><option value="0.75">Investment property, 1 unit (up to 75%)</option></select>' +
    '<label for="co-cc">Estimated closing costs</label><select id="co-cc"><option value="0.03">About 3% of the new loan</option><option value="0.02">About 2%</option><option value="0.05">About 5%</option></select></div>' +
    '<div class="res" id="co-res"></div></div></div></div>' +
    '<div class="sec"><div class="w"><h2>Cash-Out Refinance Requirements by Loan Type</h2>' +
    '<div class="tw"><table><thead><tr><th>Requirement</th><th>Conventional</th><th>FHA</th><th>VA</th></tr></thead><tbody>' +
    '<tr><td>Max loan-to-value</td><td>80% (primary, 1 unit)</td><td>80%</td><td>Up to 100% by rule; most lenders 90%</td></tr>' +
    '<tr><td>Typical credit score</td><td>About 620+</td><td>580+ (lenders often higher)</td><td>About 620+ at most lenders</td></tr>' +
    '<tr><td>Seasoning</td><td>Loan paid off at least 12 months old; 6 months on title</td><td>12 months owned and lived in, on-time payments</td><td>210 days from your first payment</td></tr>' +
    '<tr><td>Mortgage insurance or fees</td><td>None at 80% or less</td><td>1.75% upfront plus yearly MIP</td><td>Funding fee unless exempt (disability pay)</td></tr>' +
    '<tr><td>Property</td><td>Primary, second home or investment (lower limits)</td><td>Primary home only</td><td>Primary home only</td></tr></tbody></table></div>' +
    '<h2 style="margin-top:28px!important">Cash-Out Refinance vs HELOC: Which Keeps More Money in Your Pocket?</h2>' +
    '<p>The deciding question is simple: <b>is your current mortgage rate below today\'s rates?</b></p>' +
    '<ul><li><b>Yes, my rate is low:</b> keep it. A <a href="/heloc">HELOC or home equity loan</a> puts the higher rate only on the new money. The <a href="/5-day-heloc">5-Day HELOC</a> can fund in as fast as 5 days.</li>' +
    '<li><b>No, today\'s rates are close to or lower than mine:</b> a cash-out refinance can lower or match your rate and give you one payment.</li>' +
    '<li><b>I want to be mortgage-free faster:</b> look at the <a href="/wealth-builder">Wealth Builder</a> first-lien HELOC.</li></ul>' +
    '<p>See all six home equity options side by side on <a href="/homeowner-options">Cash-Out Refinance vs HELOC</a>, or check today\'s <a href="/refinance-rates">refinance rates</a>.</p>' +
    '<h2 style="margin-top:28px!important">Cash-Out Refinance Questions</h2>' + CO_FAQ.map(function (q) { return '<details><summary>' + q[0] + '</summary><p>' + q[1] + '</p></details>'; }).join('') +
    '<p class="eye" style="margin-top:24px">YOUR NEXT STEP</p><div class="ctas"><a class="c1" href="' + BOOK + 'cash-out-refinance" target="_blank" rel="noopener" data-bl="homeowners" data-tru-cta="co-book">Talk to our team about cash out</a><a class="c2" href="/apply-now" data-tru-cta="co-apply">Start my application</a><a class="c3" href="tel:+18447755626" data-tru-cta="co-call">Call (844) 775-5626</a></div>' +
    '<p class="disc">Estimates only, for education; not a loan offer or commitment to lend. Limits, seasoning and pricing vary by lender, loan type and state, and can change. Not all borrowers qualify. Mortgage products are originated by PBT Bancorp, NMLS #257781. Dan Frio, NMLS #246527. 524 Main St, Hazard, KY 41701. Equal Housing Lender.</p>' +
    '</div></div>'; };

  function coCalc() {
    var g = function (id) { return document.getElementById(id); };
    var num = function (el) { return parseFloat(String(el.value).replace(/[^0-9.]/g, '')) || 0; };
    var hv = num(g('co-hv')), bal = num(g('co-bal')), ltv = parseFloat(g('co-ty').value), cc = parseFloat(g('co-cc').value);
    var maxLoan = hv * ltv, costs = maxLoan * cc, cash = maxLoan - bal - costs;
    var out = g('co-res'); if (!out) return;
    out.innerHTML = cash > 0
      ? '<p class="k">ESTIMATED CASH TO YOU</p><p class="big">' + money(cash) + '</p><p>New loan up to ' + money(maxLoan) + ' (' + Math.round(ltv * 100) + '% of ' + money(hv) + ')</p><p>Pays off your ' + money(bal) + ' balance and about ' + money(costs) + ' in closing costs</p><p style="margin-top:10px">Is your current rate low? Compare a <a href="/heloc" style="color:#D4A24A">HELOC</a> before you replace it.</p>'
      : '<p class="k">NOT ENOUGH EQUITY YET</p><p class="big">' + money(0) + '</p><p>At ' + Math.round(ltv * 100) + '% of your home\'s value there is no cash left after paying off your balance and costs. A <a href="/heloc" style="color:#D4A24A">HELOC up to 90% to 95% combined</a> may still work.</p>';
  }

  var HE_FAQ = [
    ['What is a HELOC?', 'A home equity line of credit (HELOC) is a revolving line secured by your home. You draw what you need, pay interest only on what you use, and can draw again as you pay it down. Most have a 10-year draw period followed by a repayment period, with a variable rate tied to the Prime Rate.'],
    ['How much can I borrow with a HELOC?', 'Most of our second-lien HELOCs allow your mortgage plus the line to reach 90% to 95% of your home\'s value with strong credit, up to $750,000 depending on the program. The 5-Day HELOC offers lines from $5,000 to $1,000,000.'],
    ['What is a first-lien HELOC?', 'A first-lien HELOC replaces your mortgage instead of sitting behind it. Your paycheck goes into the line and lowers the balance every day, then you draw for bills. That is how the Wealth Builder can pay a home off years sooner for disciplined borrowers with positive monthly cash flow.'],
    ['HELOC or home equity loan?', 'Pick a HELOC when you want flexibility to draw over time. Pick a fixed-rate home equity loan when you want one lump sum and a fixed payment. The 5-Day HELOC also fixes the rate on the initial draw.'],
    ['HELOC or cash-out refinance?', 'If your first mortgage rate is lower than today\'s rates, a HELOC usually costs less because you keep that low rate. If today\'s rates are close to or below yours, a cash-out refinance can make sense. See the cash-out refinance page for the math.'],
    ['What credit score do I need for a HELOC?', 'Our 2nd-lien HELOC, fixed-rate home equity loan and renovation HELOC start at a 640 score, and HELOC Express and the bridge and investment HELOCs start at 680. Higher scores allow more borrowing and better pricing. Ask us about the Wealth Builder\'s guidelines for your scenario.']
  ];
  function card(o) {
    return '<div class="card" id="' + o.id + '"><h3>' + o.t + '</h3><div class="facts">' + o.f.map(function (x) { return '<span>' + x + '</span>'; }).join('') + '</div>' +
      '<p>' + o.d + '</p><p class="best">Best for: ' + o.b + '</p>' + (o.x ? '<details class="more"><summary>Program details</summary><ul>' + o.x.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><p class="fine">Program limits, not a quote. Your amount and rate depend on credit, CLTV, property, state and lender guidelines.</p></details>' : '') + '<div class="lk">' +
      (o.page ? '<a href="' + o.page + '" data-tru-cta="heloc-card-' + o.id + '">' + o.pl + ' &rarr;</a>' : '<a href="/apply-now" data-tru-cta="heloc-apply-' + o.id + '">Apply &rarr;</a>') +
      '<a href="' + BOOK + 'heloc-' + o.id + '" target="_blank" rel="noopener" data-bl="homeowners" data-tru-cta="heloc-quote-' + o.id + '">Get my quote &rarr;</a></div></div>';
  }
  var PROGRAMS = [
    { id: 'five', t: '5-Day HELOC', f: ['$5K to $1M', 'Fixed rate on first draw', 'Funding in as fast as 5 days'], d: 'Apply online and see your line amount with no impact to your credit score. Your first mortgage stays exactly as it is, and most lines up to $400,000 skip the full appraisal.', b: 'fast cash with a predictable payment', page: '/5-day-heloc', pl: 'See the 5-Day HELOC' },
    { id: 'express', x: ['Loan amounts $25,000 to $400,000','Credit score as low as 680; up to 95% CLTV with 720+ (90% with 680+)','10-year interest-only draw, then 20-year repayment','Variable rate (Prime + margin), 4.95% floor, 2-point yearly cap, 18% lifetime cap','Primary home 1 to 2 units or a 1-unit second home','Automated valuation instead of a full appraisal; decision typically in 1 business day','No prepayment penalty and no minimum first draw. Not available in Texas'], t: 'HELOC Express', f: ['Up to $400,000', 'Up to 95% CLTV', '680+ credit'], d: 'The fastest underwriting in our lineup: a decision typically in 1 business day and no full appraisal. 10-year interest-only draw, then 20-year repayment. Not available in Texas.', b: 'speed with strong credit and equity', app: 'heloc-express' },
    { id: 'second', x: ['Loan amounts $25,000 to $750,000','Credit score as low as 640 (80% CLTV); 680+ up to 90%; 720+ up to 95%','Primary homes 1 to 4 units and 1-unit second homes (3 to 4 units: 75% CLTV, 680+)','10-year interest-only draw, then 20-year repayment','Variable rate (Prime + margin), 4.95% floor, 2-point yearly cap, 18% lifetime cap','Debt-to-income up to 43% (45% with 720+ credit)','No full appraisal on most lines under $400,000. Not available in Texas'], t: '2nd-Lien HELOC', f: ['Up to $750,000', 'Up to 95% CLTV', '640+ credit'], d: 'The classic HELOC: keep your low first-mortgage rate and add a flexible line behind it. Draw, repay and draw again for 10 years.', b: 'keeping a low first-mortgage rate', app: 'second-lien-heloc' },
    { id: 'fixed', x: ['Loan amounts $50,000 to $500,000','Credit score as low as 640; up to 90% CLTV with 680+ (80% at 640 to 679)','10, 15 or 20-year fixed term with a fixed principal-and-interest payment','Primary homes 1 to 2 units and second homes (80% CLTV); no investment properties','Debt-to-income up to 43%','No prepayment penalty. Not available in Texas'], t: 'Fixed-Rate Home Equity Loan', f: ['Up to $500,000', 'Up to 90% CLTV', '10, 15 or 20 years'], d: 'One lump sum with a fixed rate and a predictable principal-and-interest payment. Not available in Texas.', b: 'a one-time expense like debt payoff or a big project', app: 'fixed-rate-home-equity-loan' },
    { id: 'reno', x: ['Loan amounts $50,000 to $750,000','Borrow up to 95% of the after-renovation value (720+ credit, primary 1-unit)','Total loans cannot exceed 125% of today\'s value; final approval uses a full appraisal','10-year interest-only draw, then 20-year repayment','Variable rate (Prime + margin), 4.95% floor, 2-point yearly cap, 18% lifetime cap','Primary home 1 to 2 units or a 1-unit second home. Not available in Texas'], t: 'Renovation HELOC', f: ['Up to $750,000', 'Up to 95% CLTV', 'Based on after-repair value'], d: 'Borrow against what your home will be worth after the renovation, not just what it is worth today. Not available in Texas.', b: 'remodels, additions and major repairs', app: 'renovation-heloc' },
    { id: 'bridge', x: ['Loan amounts $50,000 to $1,000,000, up to 80% CLTV','Credit score as low as 680','Open the line on your current home, even while it is listed for sale','First or second lien on a 1-unit primary residence','Debt-to-income up to 43%, or up to 49.99% with a pending sale counting both payments','10-year interest-only draw, then 20-year repayment; variable rate with a 6.95% floor. Not available in Texas'], t: 'Bridge Loan HELOC', f: ['Up to $1,000,000', 'Up to 80% CLTV', '680+ credit'], d: 'Use the equity in your current home to buy the next one before it sells, so you can make a non-contingent offer. Not available in Texas.', b: 'moving up without selling first', app: 'bridge-loan-heloc' },
    { id: 'invest', x: ['Loan amounts $50,000 to $250,000 as a second lien on a 1 to 4 unit rental','Credit score as low as 680; up to 80% CLTV on a 1-unit rental with 720+ (65% for 2 units, 50% for 3 to 4)','5-year interest-only draw, then 10-year repayment','Variable rate (Prime + margin), 6.95% floor, 2-point yearly cap, 18% lifetime cap','Reserves: 12 months under $100,000, 18 months from $100,000 to $250,000','Debt-to-income up to 43%. Not available in Texas'], t: 'Investment Property HELOC', f: ['Up to $250,000', 'Up to 80% CLTV', '1 to 4 unit rentals'], d: 'Tap the equity in a residential rental for your next down payment or improvements.', b: 'landlords growing a portfolio', app: 'investment-heloc' },
    { id: 'land', t: 'Land Loan', f: ['$50,000 to $500,000', 'Up to 80% LTV', '680+ credit'], d: 'Buy or refinance vacant land, up to 20 acres, with a 10-year fixed rate and no prepayment penalty. Available in all states.', b: 'buying a lot to build on later', x: ['10-year fixed rate, principal-and-interest payments', 'Vacant land up to 20 acres; non-residential zoning prices higher', 'Property taxes (and flood insurance if required) are escrowed', 'Reserves: none under 50% LTV, 3 months up to 65%, 6 months above 65%', 'Available in all 50 states, including Texas'] },
    { id: 'newc', t: 'New Construction 1st-Lien Line', f: ['$50,000 to $1,999,000', 'Up to 85% LTV', '680+ credit'], d: 'A first-lien line of credit to build your home: draw as construction moves along, interest-only payments, then repayment. Every file is reviewed with Dan first.', b: 'building a primary home or second home', x: ['3-year draw period; interest-only for 10 years including the draw, then 20-year repayment', 'Up to $1,999,000 at 65% LTV or less; up to $1,000,000 above 65%', 'Variable rate (Prime + margin), 4.95% floor, 2-point yearly cap, 18% lifetime cap', 'Debt-to-income up to 45%', 'Primary homes 1 to 4 units and second homes. Not available in Texas'] }
  ];
  var HE = function () { return '<div class="sec"><div class="w">' +
    '<p class="eye" style="text-align:center">HELOCS AND HOME EQUITY LOANS</p>' +
    '<h1>HELOC Options: Every Home Equity Line We Offer</h1>' +
    '<p class="lead">Keep your first mortgage and borrow against your equity, or replace your mortgage with a line that pays your home off faster. Every program, one application, compared for you.</p>' +
    '<div class="feature"><div><p class="eye">#1 PROGRAM &middot; FIRST-LIEN HELOC</p><h2>The Wealth Builder: Pay Your Home Off in Years, Not Decades</h2>' +
    '<p>The Wealth Builder replaces your mortgage with a first-lien line of credit. Your paycheck goes in, your balance drops every day, and you draw only what you need for bills. Borrowers with positive monthly cash flow can pay their home off years sooner without a bigger payment.</p>' +
    '<div class="ctas"><a class="c1" href="/wealth-builder" data-tru-cta="heloc-wb">Watch how it works &amp; run my numbers</a><a class="c3" href="' + BOOK + 'heloc-wealth-builder" target="_blank" rel="noopener" data-bl="homeowners" data-tru-cta="heloc-wb-book">Talk to our team</a></div></div>' +
    '<ul><li>Up to $750,000</li><li>Up to 90% of your home\'s value</li><li>Pay off your mortgage and other debts inside one line</li><li>Draw back out in an emergency instead of using credit cards</li><li style="font-size:13px;color:#cfd9e6">Not available in IL, NY or HI; in TX, second homes and investment properties only.</li></ul></div>' +
    '<div class="tip" id="tru-il" style="margin-top:-8px"><b>In Illinois?</b> The Wealth Builder is not available in IL yet. Chicago-area homeowners can use the <a href="#second">2nd-Lien HELOC</a>, <a href="#express">HELOC Express</a> or <a href="/5-day-heloc">5-Day HELOC</a> to keep their first-mortgage rate and tap their equity.</div>' +
    '<h2>Which Home Equity Option Fits You?</h2><div class="tw"><table><thead><tr><th>Your goal</th><th>Best fit</th></tr></thead><tbody>' +
    '<tr><td>Pay my home off faster</td><td><a href="/wealth-builder">Wealth Builder</a> (first-lien HELOC)</td></tr>' +
    '<tr><td>Cash fast, predictable payment</td><td><a href="#five">5-Day HELOC</a> or <a href="#express">HELOC Express</a></td></tr>' +
    '<tr><td>Keep my low mortgage rate and have a line on hand</td><td><a href="#second">2nd-Lien HELOC</a></td></tr>' +
    '<tr><td>One lump sum at a fixed rate</td><td><a href="#fixed">Fixed-Rate Home Equity Loan</a></td></tr>' +
    '<tr><td>Renovate my home</td><td><a href="#reno">Renovation HELOC</a></td></tr>' +
    '<tr><td>Buy my next home before selling</td><td><a href="#bridge">Bridge Loan HELOC</a></td></tr>' +
    '<tr><td>Use equity in a rental</td><td><a href="#invest">Investment Property HELOC</a></td></tr>' +
    '<tr><td>Buy land to build on</td><td><a href="#land">Land Loan</a></td></tr>' +
    '<tr><td>Build a new home</td><td><a href="#newc">New Construction 1st-Lien Line</a></td></tr>' +
    '<tr><td>Replace my mortgage and take cash</td><td><a href="/cash-out-refinance">Cash-out refinance</a></td></tr>' +
    '<tr><td>62 or older, no monthly payment</td><td><a href="/reverse-mortgage">Reverse mortgage</a></td></tr></tbody></table></div>' +
    '</div></div>' +
    '<div class="sec alt"><div class="w"><h2>All HELOC and Home Equity Loan Programs</h2><p>Limits below are program maximums; your amount depends on your credit score, combined loan-to-value (CLTV), property type and state.</p>' +
    '<div class="cards">' + PROGRAMS.map(card).join('') + '</div>' +
    '</div></div>' +
    '<div class="sec"><div class="w"><h2>HELOC vs Home Equity Loan vs Cash-Out Refinance</h2><div class="tw"><table><thead><tr><th></th><th>HELOC</th><th>Home equity loan</th><th>Cash-out refinance</th></tr></thead><tbody>' +
    '<tr><td>Your first mortgage</td><td>Stays</td><td>Stays</td><td>Replaced</td></tr>' +
    '<tr><td>How you get the money</td><td>Draw as needed</td><td>One lump sum</td><td>One lump sum</td></tr>' +
    '<tr><td>Rate</td><td>Variable, tied to Prime</td><td>Fixed</td><td>Fixed or adjustable</td></tr>' +
    '<tr><td>Typical max borrowing</td><td>90% to 95% combined</td><td>Up to 90% combined</td><td>80% (VA higher)</td></tr>' +
    '<tr><td>Best when</td><td>Your mortgage rate is low and needs vary</td><td>Your rate is low and you need one amount</td><td>Today\'s rate is near or below yours</td></tr></tbody></table></div>' +
    '<h2 style="margin-top:28px!important">How a HELOC Works</h2><p>During the draw period, usually 10 years, you borrow as needed and many programs let you pay interest only on what you use. After that, the balance is repaid over the repayment period. Most HELOC rates are variable, set at the Prime Rate plus a margin based on your credit score, CLTV and loan amount, with caps on how much the rate can change. See today\'s Prime Rate and market moves on <a href="https://command.therateupdate.com" target="_blank" rel="noopener">MBS Pulse</a>.</p>' +
    '<h2 style="margin-top:28px!important">HELOC Questions</h2>' + HE_FAQ.map(function (q) { return '<details><summary>' + q[0] + '</summary><p>' + q[1] + '</p></details>'; }).join('') +
    '<p class="eye" style="margin-top:24px">YOUR NEXT STEP</p><div class="ctas"><a class="c1" href="' + BOOK + 'heloc" target="_blank" rel="noopener" data-bl="homeowners" data-tru-cta="heloc-book">Talk to our team about a HELOC</a><a class="c2" href="/5-day-heloc" data-tru-cta="heloc-5day">Check my 5-Day HELOC offer</a><a class="c3" href="/wealth-builder" data-tru-cta="heloc-wb-bottom">See the Wealth Builder</a></div>' +
    '<p class="disc">For education only; not a loan offer or commitment to lend. Program limits shown are maximums and depend on credit score, CLTV, property type, loan amount and state; rates are variable unless stated and can change. Some programs are not available in every state. Not all borrowers qualify. Mortgage products are originated by PBT Bancorp, NMLS #257781. Dan Frio, NMLS #246527. 524 Main St, Hazard, KY 41701. Equal Housing Lender.</p>' +
    '</div></div>'; };

  function fullPage(mode) {
    var footer = document.querySelector('footer'); if (!footer || !document.body) return false;
    if (document.getElementById('tru-hp-page')) return true;
    addCss(); document.body.classList.add('tru-hp-on');
    var w = document.createElement('div'); w.id = 'tru-hp-page'; w.className = 'tru-hp';
    w.innerHTML = '<div class="tru-fb tru-open">' + (mode === 'co' ? CO() : HE()) + '</div>';
    footer.parentNode.insertBefore(w, footer);
    var faq = mode === 'co' ? CO_FAQ : HE_FAQ;
    var ld = document.createElement('script'); ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(function (q) { return { '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } }; }) });
    document.head.appendChild(ld);
    if (mode === 'co') {
      ['co-hv', 'co-bal', 'co-ty', 'co-cc'].forEach(function (id) {
        var el = document.getElementById(id);
        el.addEventListener('input', function () { coCalc(); if (!window.__truCOt) { window.__truCOt = 1; track('cash-out'); } });
        el.addEventListener('change', function () { if (el.tagName === 'INPUT') { var n = parseFloat(String(el.value).replace(/[^0-9.]/g, '')) || 0; el.value = Math.round(n).toLocaleString('en-US'); } coCalc(); });
      });
      coCalc();
    }
    if (location.hash) { var t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(function () { t.scrollIntoView({ block: 'start' }); }, 300); }
    return true;
  }

  var MENU = [['Wealth Builder (#1 program)', '/wealth-builder'], ['Start Here: Homeowner Guide', '/homeowners'], ['Lower My Rate / Switch to Fixed', '/refinance-rates#tru-rt'], ['Cash-Out Refinance', '/cash-out-refinance'], ['HELOC & Home Equity Options', '/heloc'], ['5-Day HELOC', '/5-day-heloc'], ['FHA Streamline Refinance', '/fha-refinance'], ['VA Refinance (IRRRL)', '/va-refinance'], ['Rate Watch: Free Rate Alerts', '/rate-watch'], ['Reverse Mortgage (62+)', '/reverse-mortgage']];
  function menu() {
    var li = [].slice.call(document.querySelectorAll('#navbar-top .navbar-nav > li')).filter(function (l) { var a = l.querySelector('a'); return a && /^\s*I Own a Home\s*$/i.test(a.textContent); })[0];
    if (!li || li.getAttribute('data-tru-hp')) return;
    var dd = li.querySelector('.dropdown-menu'); if (!dd) return;
    var tpl = dd.querySelector('a'); if (!tpl) return;
    var cls = tpl.className, wrapTag = tpl.parentNode !== dd ? tpl.parentNode.tagName : '';
    var wrapCls = wrapTag ? tpl.parentNode.className : '';
    dd.innerHTML = MENU.map(function (m, i) {
      var a = '<a class="' + cls + '" href="' + m[1] + '"' + (i === 0 ? ' style="font-weight:800"' : '') + '>' + m[0] + '</a>';
      return wrapTag ? '<' + wrapTag.toLowerCase() + ' class="' + wrapCls + '">' + a + '</' + wrapTag.toLowerCase() + '>' : a;
    }).join('');
    li.setAttribute('data-tru-hp', '1');
  }
  function openHash() {
    if (P !== '/heloc' || !location.hash) return;
    var c = document.getElementById(location.hash.slice(1)); if (!c || c.getAttribute('data-tru-op')) return;
    var d = c.querySelector('details.more'); if (d) d.open = true;
    c.setAttribute('data-tru-op', '1'); setTimeout(function () { c.scrollIntoView({ block: 'start' }); }, 50);
  }
  window.addEventListener('hashchange', function () { var c = document.getElementById(location.hash.slice(1)); if (c) { c.removeAttribute('data-tru-op'); openHash(); } });
  function links() {
    [].forEach.call(document.querySelectorAll('a[href]'), function (a) {
      var h = a.getAttribute('href') || '';
      var eq = h.split('?')[0].match(/^https?:\/\/tru-equity-compass\.lovable\.app(\/[^#]*)?/);
      if (eq && !a.getAttribute('data-tru-eq')) {
        var path = (eq[1] || '/').replace(/\/+$/, ''), slug = path.split('/').pop();
        var MAP = { 'heloc-express': '/heloc#express', 'second-lien-heloc': '/heloc#second', 'wealth-builder-first-lien-heloc': '/wealth-builder', 'wealth-builder': '/wealth-builder', 'fixed-rate-home-equity-loan': '/heloc#fixed', 'renovation-heloc': '/heloc#reno', 'bridge-loan-heloc': '/heloc#bridge', 'investment-heloc': '/heloc#invest', 'land-loan': '/heloc#land', 'new-construction-heloc': '/heloc#newc', '5-day-heloc': '/5-day-heloc', 'five-day-heloc': '/5-day-heloc' };
        a.setAttribute('data-tru-eq', '1');
        if (slug === 'submit-scenario') { a.setAttribute('href', BOOK + 'heloc-scenario'); a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener'); a.textContent = a.textContent.replace(/Submit a HELOC Scenario/i, 'Talk to our team about your HELOC'); }
        else { a.setAttribute('href', MAP[slug] || '/heloc'); a.removeAttribute('target'); a.removeAttribute('rel'); }
      }
      if (/^(https?:\/\/(www\.)?therateupdate\.com)?\/home-refinance\/?$/.test(h.split('?')[0])) a.setAttribute('href', '/refinance-rates');
    });
  }


  function homeCard() {
    if (P !== '/') return;
    var start = [].slice.call(document.querySelectorAll('a')).filter(function (a) { return /Start here: homeowners/i.test(a.textContent); })[0];
    if (!start) return;
    var card = start; for (var k = 0; k < 4 && card; k++) { card = card.parentElement; if (card && card.querySelector('a[href="/wealth-builder"]')) break; }
    if (!card || card.getAttribute('data-tru-hp')) return;
    var wb = card.querySelector('a[href="/wealth-builder"]'), h5 = card.querySelector('a[href="/5-day-heloc"]'), rw = card.querySelector('a[href="/rate-watch"]');
    if (!wb || !h5 || !rw) return;
    h5.setAttribute('href', '/refinance-rates#tru-rt'); h5.textContent = 'Lower my rate or switch to fixed'; h5.setAttribute('data-tru-cta', 'home-door-own-rt');
    rw.setAttribute('href', '/cash-out-refinance'); rw.textContent = 'Take cash out'; rw.setAttribute('data-tru-cta', 'home-door-own-co');
    var he = rw.cloneNode(true); he.setAttribute('href', '/heloc'); he.textContent = 'HELOC options (incl. 5-Day HELOC)'; he.setAttribute('data-tru-cta', 'home-door-own-heloc');
    var holder = rw.parentElement && rw.parentElement !== wb.parentElement.parentElement && rw.parentElement.children.length === 1 ? rw.parentElement : rw;
    var heHolder = holder === rw ? he : holder.cloneNode(false);
    if (heHolder !== he) heHolder.appendChild(he);
    holder.parentNode.insertBefore(heHolder, holder.nextSibling);
    card.setAttribute('data-tru-hp', '1');
  }
  var n = 0;
  (function poll() {
    try { menu(); } catch (e) {}
    try { homeCard(); } catch (e) {}
    try { links(); } catch (e) {}
    try { openHash(); } catch (e) {}
    try { hubDoors(); } catch (e) {}
    try { rateTerm(); } catch (e) {}
    var done = true;
    try { if (P === '/cash-out-refinance') done = fullPage('co'); if (P === '/heloc') done = fullPage('he'); } catch (e) {}
    if (++n < 35) setTimeout(poll, 400);
  })();
})();
