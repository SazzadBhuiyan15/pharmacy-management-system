const seed = [
  {id:1,name:'Paracetamol 500mg',batch:'P-101',expiry:'2027-06-30',stock:120,price:2.5},
  {id:2,name:'Amoxicillin 250mg',batch:'A-204',expiry:'2027-02-15',stock:8,price:12},
  {id:3,name:'Cetirizine 10mg',batch:'C-310',expiry:'2027-09-01',stock:64,price:5}
];
let meds = JSON.parse(localStorage.getItem('pharmacy_meds') || 'null') || seed;
let editingId = null;
const $ = id => document.getElementById(id);
const save = () => localStorage.setItem('pharmacy_meds', JSON.stringify(meds));

function status(m) {
  const days = (new Date(m.expiry) - Date.now()) / 86400000;
  if (days < 0) return '<span class="warn">Expired</span>';
  if (days <= 30) return '<span class="warn">Expiring soon</span>';
  if (m.stock < 10) return '<span class="warn">Low stock</span>';
  return '<span class="ok">In stock</span>';
}
function render() {
  const q = $('search').value.toLowerCase();
  $('rows').innerHTML = meds.filter(m => m.name.toLowerCase().includes(q)).map(m => `
    <tr><td>${m.name}</td><td>${m.batch}</td><td>${m.expiry}</td><td>${m.stock}</td>
    <td>BDT ${Number(m.price).toFixed(2)}</td><td>${status(m)}</td>
    <td><button onclick="editMed(${m.id})">Edit</button>
    <button onclick="deleteMed(${m.id})">Delete</button></td></tr>`).join('')
    || '<tr><td colspan="7">No medicines found.</td></tr>';
}
function editMed(id) {
  const m = meds.find(x => x.id === id); editingId = id;
  ['name','batch','expiry','stock','price'].forEach(f => $(f).value = m[f]);
  $('submitBtn').textContent = 'Update medicine';
}
function deleteMed(id) { meds = meds.filter(m => m.id !== id); save(); render(); }
$('medForm').addEventListener('submit', e => {
  e.preventDefault();
  const data = {name:$('name').value.trim(),batch:$('batch').value.trim(),expiry:$('expiry').value,
    stock:Number($('stock').value),price:Number($('price').value)};
  if (editingId) { Object.assign(meds.find(m => m.id === editingId), data); editingId = null; $('submitBtn').textContent = 'Add medicine'; }
  else meds.push({id:Date.now(), ...data});
  save(); e.target.reset(); render();
});
$('search').addEventListener('input', render);
save(); render();
