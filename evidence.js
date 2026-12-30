/* Draws the report from evidence-data.js. Layout lives here, figures live there. */
(() => {
  const D = window.EVIDENCE;
  if (!D) return;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const t = (en, hi) => `<span lang="en">${esc(en)}</span><span lang="hi">${esc(hi)}</span>`;
  const p = pair => t(pair[0], pair[1]);
  const inr = n => n.toLocaleString('en-IN');
  const table = (head, rows) => `<div class="table-wrap"><table><thead><tr>${head.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const bars = list => `<div class="bars-card"><table class="bars"><tbody>${list.map(([label, v]) => `<tr><th scope="row">${p(label)}</th><td class="bar-cell"><span class="bar-track" aria-hidden="true"><span class="bar-fill" style="width:${+v}%"></span></span></td><td class="num">${+v}%</td></tr>`).join('')}</tbody></table></div>`;
  const n = D.respondents;
  const total = n.girls + n.boys + n.other;
  const spent = D.money.slice(1).reduce((a, m) => a + m[1], 0);

  const parts = {
    meta: () => table([t('Report', 'रिपोर्ट'), t('Detail', 'जानकारी')], [
      [t('Report number', 'रिपोर्ट संख्या'), esc(D.report.number)],
      [t('Period', 'अवधि'), p(D.report.period)],
      [t('Survey setting', 'सर्वे का स्थान'), p(D.report.place)],
      [t('Last updated', 'आख़िरी अद्यतन'), p(D.report.updated)]]),
    summary: () => `<ul>${D.summary.map(s => `<li>${p(s)}</li>`).join('')}</ul>`,
    keys: () => `<div class="stats-grid ev-keys">${[[total, 'survey responses', 'सर्वे जवाब'], [D.totals.schools, 'schools visited', 'स्कूलों में पहुँचे'], [D.totals.students, 'students in sessions', 'सत्रों में विद्यार्थी'], [D.proofs.filter(x => x.file).length + ' / ' + D.proofs.length, 'proofs attached', 'संलग्न प्रमाण']].map(([v, en, hi]) => `<div class="stat-item"><span class="stat-num">${typeof v === 'number' ? inr(v) : v}</span><span class="stat-label">${t(en, hi)}</span></div>`).join('')}</div>`,
    registration: () => table([t('Item', 'विवरण'), t('Detail', 'जानकारी'), t('Proof', 'प्रमाण')], D.registration.map(r => [p(r[0]), p(r[1]), `<a href="#${r[2]}">${r[2]}</a>`])),
    respondents: () => `<p class="lead">${t(`${total} responses: ${n.girls} girls, ${n.boys} boys, ${n.other} others or not stated.`, `${total} जवाब: ${n.girls} लड़कियाँ, ${n.boys} लड़के, ${n.other} अन्य या नहीं बताया।`)}</p>`,
    girls: () => bars(D.girls),
    boys: () => bars(D.boys),
    schools: () => table([t('School', 'स्कूल'), t('Block', 'ब्लॉक'), t('Students', 'विद्यार्थी'), t('Visit, 2026', 'विज़िट, 2026')], D.schools.map(s => [esc(s[0]), esc(s[1]), inr(s[2]), s[3]])),
    money: () => table([t('Head', 'मद'), '₹'], D.money.map(m => [p(m[0]), inr(m[1])]).concat([[t('Balance', 'शेष'), inr(D.money[0][1] - spent)]])),
    proofs: () => `<div class="grid three">${D.proofs.map(x => `<article class="card proof" id="${esc(x.id)}">${x.file
      ? `<a class="proof-sheet" href="${esc(x.file)}">${t('Open proof', 'प्रमाण खोलें')}</a>`
      : `<div class="proof-sheet empty"><i></i><i></i><i></i><i></i><b>${t('Placeholder: not a real document', 'खाली स्थान: असली दस्तावेज़ नहीं')}</b></div>`}<div class="card-body"><h3>${esc(x.id)} · ${p(x.title)}</h3><p>${p(x.shows)}</p><p class="fine">${t('From: ', 'स्रोत: ')}${p(x.from)}<br>${x.file ? t('Status: attached', 'स्थिति: संलग्न') : t('Status: not yet uploaded', 'स्थिति: अभी अपलोड नहीं')}</p></div></article>`).join('')}</div>`
  };

  document.querySelectorAll('[data-ev]').forEach(el => { el.innerHTML = parts[el.dataset.ev](); });
  if (!D.sample) document.querySelectorAll('.ev-sample').forEach(el => el.remove());
})();
