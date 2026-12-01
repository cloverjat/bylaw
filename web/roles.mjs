// Shows which wallet is acting in each create form (payer, buyer, creator, owner) and lets people connect or switch it.
import { wallet, connect, switchAccount, short } from './circle.mjs';
let current = null;
export const currentAccount = () => current;
function paint() {
  for (const el of document.querySelectorAll('.role')) {
    const a = el.querySelector('.r_addr'), none = el.querySelector('.r_none');
    a.textContent = current ? short(current) : '';
    a.title = current || '';
    none.hidden = !!current;
    el.querySelector('.r_conn').hidden = !!current;
    el.querySelector('.r_sw').hidden = !current;
  }
}
window.addEventListener('bylaw:account', (e) => { current = e.detail || null; paint(); });
document.addEventListener('click', async (e) => {
  const b = e.target.closest && e.target.closest('.role button');
  if (!b) return;
  try { if (b.classList.contains('r_sw')) await switchAccount(); else await connect(); } catch {}
});
(async () => {
  paint();
  try {
    const w = wallet();
    const a = w && w.request ? await w.request({ method: 'eth_accounts' }) : [];
    if (a && a[0]) { current = a[0].toLowerCase(); paint(); window.dispatchEvent(new CustomEvent('bylaw:account', { detail: current })); }
  } catch {}
})();
