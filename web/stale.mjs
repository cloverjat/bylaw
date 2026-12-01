// After someone changes any field in a create form, the old review no longer matches: hide it so they must review again.
const FORMS = [['createCard', 'cn_sum', 'cn_ack', 'cn_go'], ['payCreate', 'py_sum', 'py_ack', 'py_go'], ['escCreate', 'ec_sum', 'ec_ack', 'ec_go'], ['walCreate', 'wc_sum', 'wc_ack', 'wc_go']];
for (const [card, sum, ack, go] of FORMS) {
  const c = document.getElementById(card);
  if (!c) continue;
  const reset = (e) => {
    const s = document.getElementById(sum);
    if (!s || s.hidden || (e && e.target && e.target.closest && e.target.closest('#' + sum))) return;
    s.hidden = true; document.getElementById(ack).checked = false; document.getElementById(go).disabled = true;
  };
  c.addEventListener('input', reset); c.addEventListener('change', reset);
}
