/* TRU Market Center v1 | 2027-01-01
 * Homepage only. Six existing destinations; no rates, forms, or external data added.
 * Inserts before the existing audience chooser without replacing current content.
 * Undo: use the previous pinned site loader.
 */
(function () {
  'use strict';
  var path = location.pathname.replace(/\/+$/, '') || '/';
  if (path !== '/' && path !== '/index') return;
  var id = 'tru-market-center-v1';
  if (document.getElementById(id)) return;
  var links = [
    ['Mortgage Rates Today', 'Check current market rate trends', '/todays-rates', 'rates'],
    ['Mortgage Market Dashboard', 'Treasury yields, MBS and market data', 'https://command.therateupdate.com', 'dashboard'],
    ['Mortgage Calculators', 'Estimate payments and compare options', '/mortgage-calculators', 'calculators'],
    ['TRU Rate Watch', 'Set a personalized target-rate alert', '/rate-watch', 'rate-watch'],
    ['Daily Mortgage Updates', 'Dan’s latest analysis and show notes', '/blog', 'daily-updates'],
    ['Compare Loan Estimates', 'Put your mortgage offer to the TRU Test', '/compare-loan-estimates', 'compare']
  ];
  var section = document.createElement('section');
  section.id = id;
  section.setAttribute('aria-labelledby', id + '-title');
  var heading = document.createElement('h2');
  heading.id = id + '-title';
  heading.textContent = 'The TRU Mortgage Market Center';
  section.appendChild(heading);
  var description = document.createElement('p');
  description.textContent = 'Follow mortgage rates, understand the market and run your numbers with Dan Frio.';
  section.appendChild(description);
  var grid = document.createElement('div');
  grid.className = 'tru-mc-grid';
  links.forEach(function (item) {
    var a = document.createElement('a');
    a.href = item[2];
    a.setAttribute('data-tru-cta', 'market-center-' + item[3]);
    var label = document.createElement('strong');
    label.textContent = item[0];
    var desc = document.createElement('span');
    desc.textContent = item[1];
    a.appendChild(label);
    a.appendChild(desc);
    grid.appendChild(a);
  });
  section.appendChild(grid);
  var css = document.createElement('style');
  css.id = id + '-style';
  css.textContent = [
    '#'+id+'{box-sizing:border-box;max-width:1080px;width:100%;margin:0 auto 18px;padding:18px;background:#103860;color:#fff;border-radius:14px;text-align:left;box-shadow:0 6px 20px rgba(11,39,68,.12)}',
    '#'+id+' h2{margin:0 0 5px!important;color:#fff!important;font:800 25px/1.2 Roboto,Arial,sans-serif!important;text-align:left!important}',
    '#'+id+' p{margin:0 0 14px!important;color:#e4edf7!important;font:400 15px/1.45 Roboto,Arial,sans-serif}',
    '#'+id+' .tru-mc-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}',
    '#'+id+' .tru-mc-grid a{box-sizing:border-box;display:block;min-width:0;padding:12px;background:#fff;color:#103860!important;border:2px solid transparent;border-radius:8px;line-height:1.35;text-decoration:none!important;transition:border-color .15s}',
    '#'+id+' .tru-mc-grid a:hover,#'+id+' .tru-mc-grid a:focus-visible{border-color:#d4a24a;outline:2px solid #d4a24a;outline-offset:2px}',
    '#'+id+' strong{display:block;font:800 15px/1.3 Roboto,Arial,sans-serif;color:#103860!important}',
    '#'+id+' span{display:block;font:400 13px/1.35 Roboto,Arial,sans-serif;color:#46596d;margin-top:4px}',
    '@media(max-width:680px){#'+id+'{padding:14px;margin-bottom:14px}#'+id+' h2{font-size:22px!important}#'+id+' .tru-mc-grid{grid-template-columns:repeat(2,minmax(0,1fr))}#'+id+' .tru-mc-grid a{padding:10px}#'+id+' strong{font-size:14px}}',
    '@media(max-width:330px){#'+id+' .tru-mc-grid{grid-template-columns:1fr}}'
  ].join('\n');
  var attempts = 0;
  function place() {
    if (document.getElementById(id)) return;
    var doors = document.getElementById('tru-doors');
    if (doors && doors.parentNode) {
      if (!document.getElementById(css.id)) document.head.appendChild(css);
      doors.parentNode.insertBefore(section, doors);
      return;
    }
    if (++attempts < 60) setTimeout(place, 200);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', place);
  else place();
})();
