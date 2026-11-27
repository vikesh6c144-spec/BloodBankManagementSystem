// ═══════════════════════════════════════════════════════════════
//  DATA STRUCTURES (implemented from scratch)
// ═══════════════════════════════════════════════════════════════

// ── Singly Linked List ────────────────────────────────────────
class Node { constructor(data){this.data=data;this.next=null} }
class LinkedList {
  constructor(){this.head=null;this.size=0}
  append(d){const n=new Node(d);if(!this.head){this.head=n}else{let c=this.head;while(c.next)c=c.next;c.next=n}this.size++}
  toArray(){const r=[];let c=this.head;while(c){r.push(c.data);c=c.next}return r}
  searchById(id){let c=this.head;while(c){if(c.data.donor_id===id)return c.data;c=c.next}return null}
  searchByBG(bg){const r=[];let c=this.head;while(c){if(c.data.blood_group===bg&&c.data.active_status)r.push(c.data);c=c.next}return r}
  searchByArea(area){const r=[];let c=this.head;while(c){if(c.data.area&&c.data.area.toLowerCase().includes(area.toLowerCase())&&c.data.active_status)r.push(c.data);c=c.next}return r}
  nodes(){const r=[];let c=this.head,i=0;while(c){r.push({index:i,id:c.data.donor_id||c.data.unit_id,name:c.data.name||c.data.unit_id,next:c.next?c.next.data.donor_id||c.next.data.unit_id:null});c=c.next;i++}return r}
}

// ── Hash Table ────────────────────────────────────────────────
class HashTable {
  constructor(cap=64){this.cap=cap;this.buckets=Array.from({length:cap},()=>[])}
  _hash(k){let h=0;for(const ch of String(k))h=(h*31+ch.charCodeAt(0))%this.cap;return h}
  insert(k,v){const i=this._hash(k),b=this.buckets[i];for(let j=0;j<b.length;j++)if(b[j][0]===k){b[j][1]=v;return}b.push([k,v])}
  search(k){const b=this.buckets[this._hash(k)];for(const[kk,v]of b)if(kk===k)return v;return null}
  contains(k){return this.search(k)!==null}
  delete(k){const i=this._hash(k),b=this.buckets[i];const j=b.findIndex(e=>e[0]===k);if(j>=0){b.splice(j,1);return true}return false}
  get count(){return this.buckets.reduce((s,b)=>s+b.length,0)}
  loadFactor(){return(this.count/this.cap).toFixed(2)}
  occupiedBuckets(){return this.buckets.map((b,i)=>({i,entries:b,len:b.length})).filter(b=>b.len>0)}
}

// ── FIFO Queue ────────────────────────────────────────────────
class Queue {
  constructor(){this.q=[]}
  enqueue(x){this.q.push(x)}
  dequeue(){return this.q.shift()||null}
  front(){return this.q[0]||null}
  isEmpty(){return this.q.length===0}
  size(){return this.q.length}
  display(){return[...this.q]}
}

// ── Min-Heap Priority Queue ───────────────────────────────────
const URGENCY_RANK={Critical:1,High:2,Medium:3,Routine:4};
class PriorityQueue {
  constructor(){this.heap=[];this.counter=0}
  insert(x){this.heap.push([URGENCY_RANK[x.urgency]||4,this.counter++,x]);this._bubbleUp()}
  peek(){return this.heap.length?this.heap[0][2]:null}
  extractMin(){if(!this.heap.length)return null;this._swap(0,this.heap.length-1);const r=this.heap.pop()[2];this._sinkDown(0);return r}
  size(){return this.heap.length}
  isEmpty(){return this.heap.length===0}
  display(){return[...this.heap].sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(e=>e[2])}
  _bubbleUp(){let i=this.heap.length-1;while(i>0){const p=Math.floor((i-1)/2);if(this._cmp(i,p)<0){this._swap(i,p);i=p}else break}}
  _sinkDown(i){const n=this.heap.length;while(true){let s=i,l=2*i+1,r=2*i+2;if(l<n&&this._cmp(l,s)<0)s=l;if(r<n&&this._cmp(r,s)<0)s=r;if(s!==i){this._swap(i,s);i=s}else break}}
  _cmp(a,b){return this.heap[a][0]-this.heap[b][0]||this.heap[a][1]-this.heap[b][1]}
  _swap(a,b){[this.heap[a],this.heap[b]]=[this.heap[b],this.heap[a]]}
}

// ── Merge Sort ────────────────────────────────────────────────
function mergeSort(arr,key){
  if(arr.length<=1)return arr;
  const m=Math.floor(arr.length/2);
  const L=mergeSort(arr.slice(0,m),key),R=mergeSort(arr.slice(m),key);
  const res=[];let i=0,j=0;
  while(i<L.length&&j<R.length){if(key(L[i])<=key(R[j]))res.push(L[i++]);else res.push(R[j++])}
  return res.concat(L.slice(i),R.slice(j));
}

// ── Insertion Sort ────────────────────────────────────────────
function insertionSort(arr,key){
  arr=[...arr];
  for(let i=1;i<arr.length;i++){const cur=arr[i];let j=i-1;while(j>=0&&key(arr[j])>key(cur)){arr[j+1]=arr[j];j--}arr[j+1]=cur}
  return arr;
}

// ═══════════════════════════════════════════════════════════════
//  STORAGE (localStorage)
// ═══════════════════════════════════════════════════════════════
const SAMPLE_DONORS=[
  {donor_id:"DNR-A1B2C3D4",name:"Ravi Kumar",contact:"987*****10",blood_group:"O+",area:"Hyderabad",last_donation_date:"2024-06-15",availability_status:"Available",active_status:true,age:28,gender:"Male",registered_on:"2024-01-10"},
  {donor_id:"DNR-B2C3D4E5",name:"Priya Sharma",contact:"982*****80",blood_group:"A+",area:"Mumbai",last_donation_date:"2024-08-20",availability_status:"Available",active_status:true,age:24,gender:"Female",registered_on:"2024-02-14"},
  {donor_id:"DNR-C3D4E5F6",name:"Arjun Nair",contact:"991*****78",blood_group:"B+",area:"Bengaluru",last_donation_date:"2024-07-10",availability_status:"Available",active_status:true,age:32,gender:"Male",registered_on:"2024-03-05"},
  {donor_id:"DNR-D4E5F6G7",name:"Sunita Verma",contact:"985*****10",blood_group:"AB+",area:"Delhi",last_donation_date:null,availability_status:"Available",active_status:true,age:21,gender:"Female",registered_on:"2024-04-18"},
  {donor_id:"DNR-E5F6G7H8",name:"Mohammed Rafiq",contact:"970*****56",blood_group:"O-",area:"Hyderabad",last_donation_date:"2024-09-01",availability_status:"Available",active_status:true,age:35,gender:"Male",registered_on:"2024-01-25"},
  {donor_id:"DNR-F6G7H8I9",name:"Anjali Singh",contact:"961*****00",blood_group:"A-",area:"Pune",last_donation_date:"2024-05-30",availability_status:"Available",active_status:true,age:27,gender:"Female",registered_on:"2024-02-28"},
  {donor_id:"DNR-G7H8I9J0",name:"Vikram Reddy",contact:"950*****54",blood_group:"B-",area:"Bengaluru",last_donation_date:"2024-10-05",availability_status:"Available",active_status:true,age:30,gender:"Male",registered_on:"2024-05-10"},
  {donor_id:"DNR-H8I9J0K1",name:"Meena Pillai",contact:"934*****01",blood_group:"AB-",area:"Chennai",last_donation_date:"2024-11-01",availability_status:"Available",active_status:true,age:26,gender:"Female",registered_on:"2024-06-20"},
  {donor_id:"DNR-I9J0K1L2",name:"Santosh Patel",contact:"923*****90",blood_group:"O+",area:"Ahmedabad",last_donation_date:"2024-09-15",availability_status:"On Leave",active_status:true,age:40,gender:"Male",registered_on:"2024-03-30"},
  {donor_id:"DNR-J0K1L2M3",name:"Divya Menon",contact:"911*****78",blood_group:"A+",area:"Hyderabad",last_donation_date:"2024-10-20",availability_status:"Available",active_status:true,age:23,gender:"Female",registered_on:"2024-07-11"},
];
const SAMPLE_INVENTORY=[
  {unit_id:"BU-00000001",blood_group:"O+",component_type:"Whole Blood",collection_date:"2024-10-01",expiry_date:"2025-03-10",storage_location:"Fridge A, Shelf 1",status:"Available",notes:""},
  {unit_id:"BU-00000002",blood_group:"A+",component_type:"Packed RBC",collection_date:"2024-10-05",expiry_date:"2025-03-15",storage_location:"Fridge A, Shelf 2",status:"Available",notes:""},
  {unit_id:"BU-00000003",blood_group:"B+",component_type:"Platelets",collection_date:"2024-11-10",expiry_date:"2025-01-15",storage_location:"Fridge B, Shelf 1",status:"Available",notes:""},
  {unit_id:"BU-00000004",blood_group:"AB+",component_type:"Fresh Frozen Plasma",collection_date:"2024-09-20",expiry_date:"2025-04-20",storage_location:"Freezer C",status:"Available",notes:""},
  {unit_id:"BU-00000005",blood_group:"O-",component_type:"Whole Blood",collection_date:"2024-10-15",expiry_date:"2025-03-25",storage_location:"Fridge A, Shelf 3",status:"Available",notes:"Universal donor"},
  {unit_id:"BU-00000006",blood_group:"A-",component_type:"Packed RBC",collection_date:"2024-11-01",expiry_date:"2025-04-10",storage_location:"Fridge B, Shelf 2",status:"Available",notes:""},
  {unit_id:"BU-00000007",blood_group:"B-",component_type:"Platelets",collection_date:"2024-11-12",expiry_date:"2025-01-17",storage_location:"Fridge C, Shelf 1",status:"Available",notes:""},
  {unit_id:"BU-00000008",blood_group:"O+",component_type:"Cryoprecipitate",collection_date:"2024-08-20",expiry_date:"2025-05-01",storage_location:"Freezer D",status:"Reserved",notes:"Reserved for surgery"},
  {unit_id:"BU-00000009",blood_group:"AB-",component_type:"Fresh Frozen Plasma",collection_date:"2024-10-30",expiry_date:"2025-04-30",storage_location:"Freezer C",status:"Available",notes:""},
  {unit_id:"BU-00000010",blood_group:"A+",component_type:"Whole Blood",collection_date:"2024-11-05",expiry_date:"2025-04-14",storage_location:"Fridge A, Shelf 4",status:"Available",notes:""},
];
const SAMPLE_REQUESTS=[
  {request_id:"REQ-00000001",requested_group:"O+",component_type:"Whole Blood",quantity:2,hospital_name:"City General Hospital",contact_person:"Dr. Ramesh Gupta",urgency:"Critical",status:"Open",created_at:"2024-11-13T08:30:00",notes:"Emergency surgery"},
  {request_id:"REQ-00000002",requested_group:"A+",component_type:"Packed RBC",quantity:1,hospital_name:"Apollo Medical Centre",contact_person:"Nurse Preethi",urgency:"High",status:"Open",created_at:"2024-11-13T09:15:00",notes:"Accident victim"},
  {request_id:"REQ-00000003",requested_group:"B+",component_type:"Platelets",quantity:3,hospital_name:"Rainbow Children Hospital",contact_person:"Dr. Suresh Nair",urgency:"Medium",status:"Open",created_at:"2024-11-13T10:00:00",notes:"Paediatric patient"},
  {request_id:"REQ-00000004",requested_group:"O-",component_type:"Whole Blood",quantity:2,hospital_name:"Govt District Hospital",contact_person:"Dr. Kavitha",urgency:"Routine",status:"Open",created_at:"2024-11-13T11:30:00",notes:"Stock replenishment"},
  {request_id:"REQ-00000005",requested_group:"AB+",component_type:"Fresh Frozen Plasma",quantity:1,hospital_name:"City General Hospital",contact_person:"Dr. Ravi Shankar",urgency:"Critical",status:"Fulfilled",created_at:"2024-11-12T14:00:00",notes:"Liver transplant"},
];

function load(k,def){try{const v=localStorage.getItem(k);return v?JSON.parse(v):def}catch{return def}}
function save(k,v){localStorage.setItem(k,JSON.stringify(v))}
function getDonors(){return load('bb_donors',SAMPLE_DONORS)}
function saveDonors(d){save('bb_donors',d)}
function getInventory(){return load('bb_inventory',SAMPLE_INVENTORY)}
function saveInventory(d){save('bb_inventory',d)}
function getRequests(){return load('bb_requests',SAMPLE_REQUESTS)}
function saveRequests(d){save('bb_requests',d)}
function getDonations(){return load('bb_donations',[])}
function saveDonations(d){save('bb_donations',d)}
function getDispatch(){return load('bb_dispatch',[])}
function saveDispatch(d){save('bb_dispatch',d)}

// ═══════════════════════════════════════════════════════════════
//  HELPERS
// ═══════════════════════════════════════════════════════════════
function uid(prefix){return prefix+'-'+Math.random().toString(36).substr(2,8).toUpperCase()}
function today(){return new Date().toISOString().slice(0,10)}
function daysLeft(exp){return Math.floor((new Date(exp)-new Date())/(1000*60*60*24))}
function maskContact(c){return c.length>=6?c.slice(0,3)+'*****'+c.slice(-2):'***'}
function badgeUrgency(u){return`<span class="badge badge-${u.toLowerCase()}">${u}</span>`}
function badgeStatus(s){return`<span class="badge badge-${s.toLowerCase()}">${s}</span>`}
function showAlert(elId,msg,type='success'){const el=document.getElementById(elId);el.innerHTML=`<div class="alert alert-${type}">${msg}</div>`;setTimeout(()=>el.innerHTML='',4000)}

function makeTable(headers,rows){
  if(!rows.length)return'<div class="alert alert-info">No records found.</div>';
  return`<div class="table-wrap"><table><thead><tr>${headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

function barChart(data,maxVal){
  if(!Object.keys(data).length)return'<div class="alert alert-info">No data.</div>';
  const max=maxVal||Math.max(...Object.values(data),1);
  return Object.entries(data).map(([k,v])=>`
    <div class="chart-row">
      <span class="chart-label">${k}</span>
      <div class="chart-bar-wrap"><div class="chart-bar" style="width:${Math.round(v/max*100)}%">${v}</div></div>
      <span class="chart-count">${v}</span>
    </div>`).join('');
}

// ═══════════════════════════════════════════════════════════════
//  NAVIGATION
// ═══════════════════════════════════════════════════════════════
function showPage(id,link){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('nav a').forEach(a=>a.classList.remove('active'));
  document.getElementById('page-'+id).classList.add('active');
  if(link)link.classList.add('active');
  const renders={dashboard:renderDashboard,donors:()=>{renderAllDonors();populateDonorSelect()},
    inventory:renderInventory,requests:()=>{renderPriorityQueue();renderFifoQueue();renderAllRequests()},
    matching:()=>{},donations:()=>{populateDonorSelect2();renderDonationHistory()},
    dispatch:()=>{populateDispatchDropdowns();renderDispatchHistory()},
    reports:renderReports,dsa:renderDSA};
  if(renders[id])renders[id]();
  if(window.innerWidth<=768)document.getElementById('sidebar').classList.remove('open');
}

function showTab(prefix,id,btn){
  document.querySelectorAll(`[id^="${prefix}-tab-"]`).forEach(p=>p.classList.remove('active'));
  btn.closest('.tabs').querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
  document.getElementById(`${prefix}-tab-${id}`).classList.add('active');
  btn.classList.add('active');
  if(prefix==='inv'&&id==='view')renderInventory();
  if(prefix==='req'&&id==='priority')renderPriorityQueue();
  if(prefix==='req'&&id==='fifo')renderFifoQueue();
  if(prefix==='req'&&id==='all')renderAllRequests();
  if(prefix==='don'&&id==='history')renderDonationHistory();
  if(prefix==='disp'&&id==='history')renderDispatchHistory();
  if(prefix==='dsa')renderDSATab(id);
}

function toggleSidebar(){document.getElementById('sidebar').classList.toggle('open')}

// ═══════════════════════════════════════════════════════════════
//  DASHBOARD
// ═══════════════════════════════════════════════════════════════
function renderDashboard(){
  const donors=getDonors(),inventory=getInventory(),requests=getRequests(),donations=getDonations();
  const activeDonors=donors.filter(d=>d.active_status);
  const availUnits=inventory.filter(u=>u.status==='Available');
  const openReqs=requests.filter(r=>r.status==='Open');
  const criticalReqs=openReqs.filter(r=>r.urgency==='Critical');

  document.getElementById('dash-metrics').innerHTML=[
    {label:'Active Donors',value:activeDonors.length,sub:'Registered'},
    {label:'Available Units',value:availUnits.length,sub:'In stock'},
    {label:'Open Requests',value:openReqs.length,sub:'Pending'},
    {label:'Critical Requests',value:criticalReqs.length,sub:'Urgent'},
    {label:'Total Donations',value:donations.length,sub:'Recorded'},
  ].map(m=>`<div class="metric-card"><div class="label">${m.label}</div><div class="value">${m.value}</div><div class="sub">${m.sub}</div></div>`).join('');

  const stockByGroup={};
  availUnits.forEach(u=>{stockByGroup[u.blood_group]=(stockByGroup[u.blood_group]||0)+1});
  document.getElementById('dash-stock-chart').innerHTML=barChart(stockByGroup);

  const urgByType={Critical:0,High:0,Medium:0,Routine:0};
  openReqs.forEach(r=>urgByType[r.urgency]=(urgByType[r.urgency]||0)+1);
  document.getElementById('dash-urgency-chart').innerHTML=barChart(urgByType,Math.max(...Object.values(urgByType),1));

  const alerts=inventory.filter(u=>{if(u.status!=='Available')return false;const d=daysLeft(u.expiry_date);return d>=0&&d<=7});
  document.getElementById('dash-alerts').innerHTML=alerts.length
    ?makeTable(['Unit ID','Group','Component','Expires','Days Left','Location'],
        alerts.sort((a,b)=>daysLeft(a.expiry_date)-daysLeft(b.expiry_date)).map(u=>[u.unit_id,u.blood_group,u.component_type,u.expiry_date,daysLeft(u.expiry_date),u.storage_location]))
    :'<div class="alert alert-success">✅ No units expiring in the next 7 days.</div>';

  const acts=[];
  donors.slice().sort((a,b)=>b.registered_on?.localeCompare(a.registered_on||'')).slice(0,3)
    .forEach(d=>acts.push(`👤 Donor <strong>${d.name}</strong> (${d.blood_group}) registered on ${d.registered_on}`));
  requests.slice().sort((a,b)=>b.created_at?.localeCompare(a.created_at||'')).slice(0,3)
    .forEach(r=>acts.push(`📋 Request <strong>${r.request_id}</strong> — ${r.urgency} ${r.requested_group} from ${r.hospital_name}`));
  document.getElementById('dash-activity').innerHTML=acts.length
    ?'<ul style="padding-left:20px;line-height:2;font-size:.85rem">'+acts.map(a=>`<li>${a}</li>`).join('')+'</ul>'
    :'<div class="alert alert-info">No recent activity.</div>';
}

// ═══════════════════════════════════════════════════════════════
//  DONORS
// ═══════════════════════════════════════════════════════════════
function registerDonor(){
  const name=document.getElementById('d-name').value.trim();
  const bg=document.getElementById('d-bg').value;
  const contact=document.getElementById('d-contact').value.trim();
  const area=document.getElementById('d-area').value.trim();
  if(!name||!contact||!area){showAlert('donor-alert','❌ Name, Contact, and Area are required.','error');return}
  const donor={donor_id:uid('DNR'),name,blood_group:bg,contact:maskContact(contact),area,
    age:+document.getElementById('d-age').value,gender:document.getElementById('d-gender').value,
    last_donation_date:document.getElementById('d-lastdon').value||null,
    availability_status:'Available',active_status:true,registered_on:today()};
  const donors=getDonors();donors.push(donor);saveDonors(donors);
  showAlert('donor-alert',`✅ Donor <strong>${name}</strong> registered! ID: <code>${donor.donor_id}</code>`);
  ['d-name','d-contact','d-area'].forEach(id=>document.getElementById(id).value='');
  renderAllDonors();
}

function searchDonors(){
  const mode=document.getElementById('s-mode').value;
  const val=document.getElementById('s-val').value.trim();
  if(!val){document.getElementById('search-result').innerHTML='<div class="alert alert-warning">Enter a search value.</div>';return}
  const donors=getDonors();
  const ll=new LinkedList();donors.forEach(d=>ll.append(d));
  const ht=new HashTable();donors.forEach(d=>ht.insert(d.donor_id,d));
  let results=[],method='';
  if(mode==='id'){const r=ht.search(val);results=r?[r]:[];method='✅ Hash Table O(1) lookup'}
  else if(mode==='bg'){results=ll.searchByBG(val.toUpperCase());method='Linked List traversal'}
  else{results=ll.searchByArea(val);method='Linked List traversal'}
  const info=`<div class="alert alert-info">${method} — ${results.length} result(s)</div>`;
  document.getElementById('search-result').innerHTML=info+(results.length
    ?makeTable(['ID','Name','Blood Group','Area','Availability','Active','Last Donation'],
        results.map(d=>[d.donor_id,d.name,d.blood_group,d.area,d.availability_status,d.active_status?'✅':'❌',d.last_donation_date||'—']))
    :'<div class="alert alert-error">❌ No donors found.</div>');
}

function loadDonorForUpdate(){
  const id=document.getElementById('u-id').value.trim();
  if(!id)return;
  const donors=getDonors();
  const d=donors.find(x=>x.donor_id===id);
  if(!d){document.getElementById('update-form').innerHTML='<div class="alert alert-error">❌ Donor not found.</div>';return}
  document.getElementById('update-form').innerHTML=`
    <div class="alert alert-info">Editing: <strong>${d.name}</strong> (${d.blood_group})</div>
    <div class="form-grid">
      <div class="form-group"><label>Area</label><input id="u-area" value="${d.area}"/></div>
      <div class="form-group"><label>Availability</label><select id="u-avail">
        ${['Available','Unavailable','On Leave'].map(a=>`<option${a===d.availability_status?' selected':''}>${a}</option>`).join('')}
      </select></div>
    </div>
    <div class="btn-group" style="margin-top:12px">
      <button class="btn btn-primary" onclick="saveDonorUpdate('${id}')">💾 Save Changes</button>
      <button class="btn btn-warning" onclick="deactivateDonor('${id}')">🚫 Deactivate</button>
    </div>`;
}

function saveDonorUpdate(id){
  const donors=getDonors();
  const i=donors.findIndex(d=>d.donor_id===id);if(i<0)return;
  donors[i].area=document.getElementById('u-area').value;
  donors[i].availability_status=document.getElementById('u-avail').value;
  saveDonors(donors);showAlert('donor-alert','✅ Donor updated successfully!');renderAllDonors();
}
function deactivateDonor(id){
  const donors=getDonors();const i=donors.findIndex(d=>d.donor_id===id);if(i<0)return;
  donors[i].active_status=false;donors[i].availability_status='Unavailable';
  saveDonors(donors);showAlert('donor-alert','⚠️ Donor deactivated.','warning');renderAllDonors();
  document.getElementById('update-form').innerHTML='';
}

function renderAllDonors(){
  const sort=document.getElementById('donor-sort')?.value||'name';
  let donors=[...getDonors()];
  if(sort==='name')donors=mergeSort(donors,d=>d.name?.toLowerCase()||'');
  else if(sort==='bg')donors=mergeSort(donors,d=>d.blood_group||'');
  else donors=mergeSort(donors,d=>d.registered_on||'').reverse();
  document.getElementById('all-donors-table').innerHTML=donors.length
    ?makeTable(['ID','Name','Blood Group','Area','Age','Availability','Active','Last Donation','Registered'],
        donors.map(d=>[d.donor_id,d.name,d.blood_group,d.area,d.age||'—',d.availability_status,
          d.active_status?badgeStatus('active'):badgeStatus('inactive'),d.last_donation_date||'—',d.registered_on||'—']))
    :'<div class="alert alert-info">No donors registered yet.</div>';
}

// ═══════════════════════════════════════════════════════════════
//  INVENTORY
// ═══════════════════════════════════════════════════════════════
function addUnit(){
  const col=document.getElementById('i-coldate').value;
  const exp=document.getElementById('i-expdate').value;
  const loc=document.getElementById('i-loc').value.trim();
  if(!col||!exp||!loc){showAlert('inv-alert','❌ Collection date, expiry date and location are required.','error');return}
  if(exp<=col){showAlert('inv-alert','❌ Expiry must be after collection date.','error');return}
  const unit={unit_id:uid('BU'),blood_group:document.getElementById('i-bg').value,
    component_type:document.getElementById('i-comp').value,collection_date:col,expiry_date:exp,
    storage_location:loc,status:'Available',notes:document.getElementById('i-notes').value,added_on:today()};
  const inv=getInventory();inv.push(unit);saveInventory(inv);
  showAlert('inv-alert',`✅ Unit <strong>${unit.unit_id}</strong> added! Expires: ${exp}`);
  ['i-coldate','i-expdate','i-loc','i-notes'].forEach(id=>document.getElementById(id).value='');
}

function renderInventory(){
  const fbg=document.getElementById('f-bg')?.value||'';
  const fst=document.getElementById('f-status')?.value||'';
  const sort=document.getElementById('i-sort')?.value||'expiry';
  let units=[...getInventory()];
  if(fbg)units=units.filter(u=>u.blood_group===fbg);
  if(fst)units=units.filter(u=>u.status===fst);
  if(sort==='expiry')units=mergeSort(units,u=>u.expiry_date||'9999');
  else units=mergeSort(units,u=>u.blood_group||'');
  document.getElementById('inv-table').innerHTML=units.length
    ?makeTable(['Unit ID','Blood Group','Component','Collected','Expires','Days Left','Location','Status'],
        units.map(u=>{const dl=daysLeft(u.expiry_date);const dlStr=dl<0?`<span style="color:red;font-weight:700">${dl}</span>`:dl<=7?`<span style="color:orange;font-weight:700">${dl}</span>`:`<span style="color:green">${dl}</span>`;
          return[u.unit_id,u.blood_group,u.component_type,u.collection_date,u.expiry_date,dlStr,u.storage_location,badgeStatus(u.status)]}))
    :'<div class="alert alert-info">No units match filters.</div>';
}

function loadUnitForUpdate(){
  const id=document.getElementById('ui-id').value.trim();
  const inv=getInventory();const u=inv.find(x=>x.unit_id===id);
  if(!u){document.getElementById('unit-update-form').innerHTML='<div class="alert alert-error">❌ Unit not found.</div>';return}
  document.getElementById('unit-update-form').innerHTML=`
    <div class="alert alert-info">Unit: <strong>${id}</strong> | ${u.blood_group} ${u.component_type} | Expires: ${u.expiry_date}</div>
    <div class="form-grid"><div class="form-group"><label>New Status</label>
      <select id="u-unit-status">${['Available','Reserved','Issued','Expired','Discarded'].map(s=>`<option${s===u.status?' selected':''}>${s}</option>`).join('')}</select>
    </div></div>
    <div class="btn-group" style="margin-top:12px"><button class="btn btn-primary" onclick="saveUnitStatus('${id}')">💾 Update Status</button></div>`;
}
function saveUnitStatus(id){
  const inv=getInventory();const i=inv.findIndex(u=>u.unit_id===id);if(i<0)return;
  inv[i].status=document.getElementById('u-unit-status').value;saveInventory(inv);
  showAlert('inv-alert','✅ Unit status updated!');document.getElementById('unit-update-form').innerHTML='';
}

// ═══════════════════════════════════════════════════════════════
//  REQUESTS
// ═══════════════════════════════════════════════════════════════
function submitRequest(){
  const hospital=document.getElementById('r-hospital').value.trim();
  const contact=document.getElementById('r-contact').value.trim();
  if(!hospital||!contact){showAlert('req-alert','❌ Hospital name and contact person are required.','error');return}
  const urgency=document.getElementById('r-urgency').value;
  const req={request_id:uid('REQ'),requested_group:document.getElementById('r-bg').value,
    component_type:document.getElementById('r-comp').value,quantity:+document.getElementById('r-qty').value,
    hospital_name:hospital,contact_person:contact,urgency,status:'Open',
    created_at:new Date().toISOString().slice(0,19),notes:document.getElementById('r-notes').value};
  const reqs=getRequests();reqs.push(req);saveRequests(reqs);
  const q=['Critical','High'].includes(urgency)?'Priority Queue':'FIFO Queue';
  showAlert('req-alert',`✅ Request <strong>${req.request_id}</strong> submitted → routed to <strong>${q}</strong>!`);
  ['r-hospital','r-contact','r-notes'].forEach(id=>document.getElementById(id).value='');
}

function renderPriorityQueue(){
  const reqs=getRequests().filter(r=>r.status==='Open'&&['Critical','High'].includes(r.urgency));
  const pq=new PriorityQueue();reqs.forEach(r=>pq.insert(r));
  const items=pq.display();
  const next=pq.peek();
  document.getElementById('pq-next-info').innerHTML=next
    ?`<div class="alert alert-error">🔴 <strong>Next to serve:</strong> <code>${next.request_id}</code> — <strong>${next.urgency}</strong> | ${next.requested_group} × ${next.quantity} | ${next.hospital_name}
      <button class="btn btn-primary btn-sm" style="margin-left:12px" onclick="serveRequest('${next.request_id}')">⚡ Serve Next</button></div>`
    :'<div class="alert alert-success">✅ Priority queue is empty — no urgent requests pending.</div>';
  const urg={Critical:'🔴',High:'🟠'};
  document.getElementById('pq-viz').innerHTML=items.length?`<div class="queue-viz">${items.map((r,i)=>`<div class="queue-item${i===0?' front':''}"><div>${urg[r.urgency]||''} ${r.urgency}</div><small>${r.request_id}</small><small>${r.requested_group}</small></div>${i<items.length-1?'<span class="queue-arrow">→</span>':''}`).join('')}</div>`:'';
  document.getElementById('pq-table').innerHTML=items.length
    ?makeTable(['Request ID','Urgency','Blood Group','Component','Qty','Hospital','Contact','Created'],
        items.map(r=>[r.request_id,badgeUrgency(r.urgency),r.requested_group,r.component_type,r.quantity,r.hospital_name,r.contact_person,r.created_at.slice(0,16)]))
    :'<div class="alert alert-info">No urgent open requests.</div>';
}

function renderFifoQueue(){
  const reqs=getRequests().filter(r=>r.status==='Open'&&['Medium','Routine'].includes(r.urgency))
    .sort((a,b)=>a.created_at.localeCompare(b.created_at));
  const q=new Queue();reqs.forEach(r=>q.enqueue(r));
  const items=q.display();const next=q.front();
  document.getElementById('fifo-next-info').innerHTML=next
    ?`<div class="alert alert-info">📌 <strong>Next in FIFO:</strong> <code>${next.request_id}</code> — ${next.urgency} | ${next.requested_group} × ${next.quantity} | ${next.hospital_name}
      <button class="btn btn-secondary btn-sm" style="margin-left:12px" onclick="serveRequest('${next.request_id}')">▶️ Dequeue Next</button></div>`
    :'<div class="alert alert-success">✅ FIFO queue is empty.</div>';
  document.getElementById('fifo-viz').innerHTML=items.length?`<div class="queue-viz">${items.map((r,i)=>`<div class="queue-item${i===0?' front':i===items.length-1?' back':''}"><div>${r.urgency}</div><small>${r.request_id}</small><small>${r.requested_group}</small></div>${i<items.length-1?'<span class="queue-arrow">→</span>':''}`).join('')}</div>`:'';
  document.getElementById('fifo-table').innerHTML=items.length
    ?makeTable(['Request ID','Urgency','Blood Group','Component','Qty','Hospital','Created'],
        items.map(r=>[r.request_id,badgeUrgency(r.urgency),r.requested_group,r.component_type,r.quantity,r.hospital_name,r.created_at.slice(0,16)]))
    :'<div class="alert alert-info">No routine open requests.</div>';
}

function serveRequest(id){
  const reqs=getRequests();const i=reqs.findIndex(r=>r.request_id===id);if(i<0)return;
  reqs[i].status='Fulfilled';reqs[i].handled_at=new Date().toISOString().slice(0,19);saveRequests(reqs);
  showAlert('req-alert',`✅ Request <code>${id}</code> marked as Fulfilled.`);
  renderPriorityQueue();renderFifoQueue();renderAllRequests();
}

function renderAllRequests(){
  const f=document.getElementById('r-filter-status')?.value||'';
  let reqs=[...getRequests()].sort((a,b)=>b.created_at.localeCompare(a.created_at));
  if(f)reqs=reqs.filter(r=>r.status===f);
  document.getElementById('all-req-table').innerHTML=reqs.length
    ?makeTable(['Request ID','Urgency','Group','Component','Qty','Hospital','Status','Created','Handled'],
        reqs.map(r=>[r.request_id,badgeUrgency(r.urgency),r.requested_group,r.component_type,r.quantity,r.hospital_name,badgeStatus(r.status),r.created_at.slice(0,16),r.handled_at?.slice(0,16)||'—']))
    :'<div class="alert alert-info">No requests found.</div>';
}

// ═══════════════════════════════════════════════════════════════
//  MATCHING
// ═══════════════════════════════════════════════════════════════
function matchDonors(){
  const bg=document.getElementById('m-bg').value;
  const area=document.getElementById('m-area').value.trim();
  const avail=document.getElementById('m-avail').value;
  const donors=getDonors();
  const ll=new LinkedList();donors.forEach(d=>ll.append(d));
  let results=ll.toArray().filter(d=>d.active_status&&d.blood_group===bg);
  if(area)results=results.filter(d=>d.area?.toLowerCase().includes(area.toLowerCase()));
  if(avail)results=results.filter(d=>d.availability_status===avail);
  document.getElementById('match-result').innerHTML=results.length
    ?`<div class="section"><div class="section-title">Results for Blood Group ${bg}</div>
      <div class="alert alert-success">✅ Found <strong>${results.length}</strong> potential candidate(s) — traversed ${ll.size} linked-list nodes</div>
      ${makeTable(['Donor ID','Name','Blood Group','Area','Contact (masked)','Availability','Last Donation'],
        results.map(d=>[d.donor_id,d.name,d.blood_group,d.area,d.contact,d.availability_status,d.last_donation_date||'—']))}
      <div class="alert alert-warning" style="margin-top:12px">⚠️ The above are <strong>potential leads only</strong>. Blood-bank staff must verify clinical compatibility before any action.</div>
      </div>`
    :`<div class="section"><div class="alert alert-error">❌ No available donors found for ${bg}${area?' in '+area:''}.</div></div>`;
}

// ═══════════════════════════════════════════════════════════════
//  DONATIONS
// ═══════════════════════════════════════════════════════════════
function populateDonorSelect(){
  const sel=document.getElementById('don-donor');if(!sel)return;
  const donors=getDonors().filter(d=>d.active_status);
  sel.innerHTML=donors.map(d=>`<option value="${d.donor_id}">${d.name} (${d.donor_id}) — ${d.blood_group}</option>`).join('');
}
function populateDonorSelect2(){populateDonorSelect()}

function recordDonation(){
  const donorId=document.getElementById('don-donor').value;
  const date=document.getElementById('don-date').value;
  const centre=document.getElementById('don-centre').value.trim();
  if(!date||!centre){showAlert('don-alert','❌ Date and collection centre required.','error');return}
  const rec={donation_id:uid('DON'),donor_id:donorId,donation_date:date,collection_centre:centre,
    volume_ml:+document.getElementById('don-vol').value,notes:document.getElementById('don-notes').value,recorded_on:today()};
  const dons=getDonations();dons.push(rec);saveDonations(dons);
  const donors=getDonors();const i=donors.findIndex(d=>d.donor_id===donorId);
  if(i>=0){donors[i].last_donation_date=date;saveDonors(donors);}
  showAlert('don-alert',`✅ Donation <strong>${rec.donation_id}</strong> recorded!`);
  document.getElementById('don-date').value='';document.getElementById('don-centre').value='';
  renderDonationHistory();
}

function renderDonationHistory(){
  const dons=[...getDonations()].sort((a,b)=>b.donation_date.localeCompare(a.donation_date));
  const dmap={};getDonors().forEach(d=>dmap[d.donor_id]=d.name);
  document.getElementById('don-history-table').innerHTML=dons.length
    ?makeTable(['Donation ID','Donor','Date','Centre','Volume (mL)','Notes'],
        dons.map(d=>[d.donation_id,dmap[d.donor_id]||d.donor_id,d.donation_date,d.collection_centre,d.volume_ml,d.notes||'—']))
    :'<div class="alert alert-info">No donation records yet.</div>';
}

// ═══════════════════════════════════════════════════════════════
//  DISPATCH
// ═══════════════════════════════════════════════════════════════
function populateDispatchDropdowns(){
  const reqs=getRequests().filter(r=>r.status==='Open');
  const units=getInventory().filter(u=>u.status==='Available');
  document.getElementById('disp-req').innerHTML=reqs.length
    ?reqs.map(r=>`<option value="${r.request_id}">${r.request_id} — ${r.requested_group} × ${r.quantity} | ${r.hospital_name} [${r.urgency}]</option>`).join('')
    :'<option>No open requests</option>';
  document.getElementById('disp-unit').innerHTML=units.length
    ?units.map(u=>`<option value="${u.unit_id}">${u.unit_id} — ${u.blood_group} ${u.component_type} (Exp: ${u.expiry_date})</option>`).join('')
    :'<option>No available units</option>';
}

function recordDispatch(){
  const reqId=document.getElementById('disp-req').value;
  const unitId=document.getElementById('disp-unit').value;
  const staff=document.getElementById('disp-staff').value.trim();
  if(!staff){showAlert('disp-alert','❌ Responsible staff name required.','error');return}
  const rec={dispatch_id:`DSP-${Date.now()}`,request_id:reqId,unit_id:unitId,staff,
    dispatched_at:new Date().toISOString().slice(0,19),notes:document.getElementById('disp-notes').value};
  const disp=getDispatch();disp.push(rec);saveDispatch(disp);
  const inv=getInventory();const iu=inv.findIndex(u=>u.unit_id===unitId);
  if(iu>=0){inv[iu].status='Issued';saveInventory(inv);}
  const reqs=getRequests();const ir=reqs.findIndex(r=>r.request_id===reqId);
  if(ir>=0){reqs[ir].status='Fulfilled';reqs[ir].handled_at=new Date().toISOString().slice(0,19);saveRequests(reqs);}
  showAlert('disp-alert',`✅ Unit <strong>${unitId}</strong> dispatched for request <strong>${reqId}</strong>!`);
  document.getElementById('disp-staff').value='';populateDispatchDropdowns();renderDispatchHistory();
}

function renderDispatchHistory(){
  const disp=[...getDispatch()].sort((a,b)=>b.dispatched_at.localeCompare(a.dispatched_at));
  document.getElementById('disp-history-table').innerHTML=disp.length
    ?makeTable(['Dispatch ID','Request ID','Unit ID','Staff','Dispatched At','Notes'],
        disp.map(d=>[d.dispatch_id,d.request_id,d.unit_id,d.staff,d.dispatched_at.slice(0,16),d.notes||'—']))
    :'<div class="alert alert-info">No dispatch records yet.</div>';
}

// ═══════════════════════════════════════════════════════════════
//  REPORTS
// ═══════════════════════════════════════════════════════════════
function renderReports(){
  const donors=getDonors(),units=getInventory(),reqs=getRequests(),dons=getDonations();
  const avail=units.filter(u=>u.status==='Available');
  const openR=reqs.filter(r=>r.status==='Open');
  const totalVol=dons.reduce((s,d)=>s+(d.volume_ml||0),0);
  document.getElementById('rep-metrics').innerHTML=[
    {label:'Total Donors',value:donors.length},{label:'Available Units',value:avail.length},
    {label:'Open Requests',value:openR.length},{label:'Total Donations',value:dons.length},
    {label:'Total Volume (mL)',value:totalVol.toLocaleString()},
  ].map(m=>`<div class="metric-card"><div class="label">${m.label}</div><div class="value">${m.value}</div></div>`).join('');
  const stockByGroup={};avail.forEach(u=>{stockByGroup[u.blood_group]=(stockByGroup[u.blood_group]||0)+1});
  document.getElementById('rep-stock-chart').innerHTML=barChart(stockByGroup);
  const urgData={Critical:0,High:0,Medium:0,Routine:0};openR.forEach(r=>urgData[r.urgency]=(urgData[r.urgency]||0)+1);
  document.getElementById('rep-urgency-chart').innerHTML=barChart(urgData);
  const days=+document.getElementById('rep-days')?.value||7;
  const alerts=units.filter(u=>{if(u.status!=='Available')return false;const d=daysLeft(u.expiry_date);return d>=0&&d<=days});
  document.getElementById('rep-alerts').innerHTML=alerts.length
    ?makeTable(['Unit ID','Group','Component','Expires','Days Left','Location'],
        mergeSort(alerts,u=>daysLeft(u.expiry_date)).map(u=>[u.unit_id,u.blood_group,u.component_type,u.expiry_date,daysLeft(u.expiry_date),u.storage_location]))
    :'<div class="alert alert-success">✅ No units expiring in that window.</div>';
}

function downloadCSV(type){
  let data,name;
  if(type==='donors'){data=getDonors();name='donors_report.csv'}
  else if(type==='inventory'){data=getInventory();name='inventory_report.csv'}
  else{data=getRequests();name='requests_report.csv'}
  if(!data.length)return;
  const keys=Object.keys(data[0]);
  const csv=[keys.join(','),...data.map(r=>keys.map(k=>JSON.stringify(r[k]??'')).join(','))].join('\n');
  const a=document.createElement('a');a.href='data:text/csv;charset=utf-8,'+encodeURIComponent(csv);a.download=name;a.click();
}

// ═══════════════════════════════════════════════════════════════
//  DSA VISUALIZER
// ═══════════════════════════════════════════════════════════════
function renderDSA(){renderDSATab('ll')}

function renderDSATab(tab){
  if(tab==='ll')renderLinkedListViz();
  if(tab==='ht')renderHashTableViz();
  if(tab==='q')renderQueueViz();
  if(tab==='sort')renderSortComparison();
}

function renderLinkedListViz(){
  const donors=getDonors();
  const ll=new LinkedList();donors.forEach(d=>ll.append(d));
  const nodes=ll.nodes();
  document.getElementById('ll-viz').innerHTML=nodes.length
    ?`<div class="node-chain">${nodes.map((n,i)=>`<div class="node-box"><b>${n.id}</b><small>${n.name}</small></div>${n.next?'<span class="node-arrow">→</span>':''}`).join('')}<span class="null-box">NULL</span></div>`
    :'<div class="alert alert-info">No donors in linked list.</div>';
  document.getElementById('ll-stats').innerHTML=`<div class="alert alert-info">Total nodes: <strong>${ll.size}</strong> | append → O(n) | insert_head → O(1) | search → O(n) | delete → O(n)</div>`;
}

function renderHashTableViz(){
  const donors=getDonors();
  const ht=new HashTable(32);donors.forEach(d=>ht.insert(d.donor_id,d.name));
  document.getElementById('ht-stats').innerHTML=[
    {l:'Capacity',v:ht.cap},{l:'Entries',v:ht.count},
    {l:'Used Buckets',v:ht.occupiedBuckets().length},{l:'Load Factor',v:ht.loadFactor()},
  ].map(m=>`<div class="metric-card"><div class="label">${m.l}</div><div class="value" style="font-size:1.3rem">${m.v}</div></div>`).join('');
  const cols=ht.occupiedBuckets().filter((_,i)=>i<16);
  document.getElementById('ht-buckets').innerHTML=`<div class="bucket-grid">${cols.map(b=>`<div class="bucket"><div class="bucket-idx">Bucket #${b.i} (chain: ${b.len})</div>${b.entries.map(([k,v])=>`<div class="bucket-entry">${k}</div>`).join('')}</div>`).join('')}</div>`;
}

function htDemoHash(){
  const key=document.getElementById('ht-demo-key').value.trim();
  if(!key){document.getElementById('ht-demo-result').innerHTML='';return}
  let h=0;
  for(const ch of key)h=(h*31+ch.charCodeAt(0))%32;
  document.getElementById('ht-demo-result').innerHTML=`<div class="alert alert-info">Key: <code>${key}</code> → Bucket index: <strong>${h}</strong> (capacity=32) | hash = polynomial rolling hash mod 32</div>`;
}

function renderQueueViz(){
  const reqs=getRequests().filter(r=>r.status==='Open');
  const fifoItems=reqs.filter(r=>['Medium','Routine'].includes(r.urgency)).sort((a,b)=>a.created_at.localeCompare(b.created_at));
  const pqItems=(()=>{const pq=new PriorityQueue();reqs.filter(r=>['Critical','High'].includes(r.urgency)).forEach(r=>pq.insert(r));return pq.display()})();
  const urg={Critical:'🔴',High:'🟠',Medium:'🟡',Routine:'🟢'};
  document.getElementById('fifo-q-viz').innerHTML=fifoItems.length
    ?`<div class="queue-viz">${fifoItems.map((r,i)=>`<div class="queue-item${i===0?' front':i===fifoItems.length-1?' back':''}"><div>${urg[r.urgency]} ${r.urgency}</div><small>${r.request_id}</small></div>${i<fifoItems.length-1?'<span class="queue-arrow">→</span>':''}`).join('')}</div>
    <p style="font-size:.78rem;color:var(--muted);margin-top:20px">Size: ${fifoItems.length}</p>`
    :'<div class="alert alert-info">No routine/medium requests in queue.</div>';
  document.getElementById('pq-q-viz').innerHTML=pqItems.length
    ?`<div class="queue-viz">${pqItems.map((r,i)=>`<div class="queue-item${i===0?' front':''}"><div>${urg[r.urgency]} ${r.urgency}</div><small>${r.request_id}</small></div>${i<pqItems.length-1?'<span class="queue-arrow">→</span>':''}`).join('')}</div>
    <p style="font-size:.78rem;color:var(--muted);margin-top:20px">Heap size: ${pqItems.length}</p>`
    :'<div class="alert alert-info">No urgent requests in priority queue.</div>';
}

function renderSortComparison(){
  const units=getInventory().slice(0,15);
  const keyFn=u=>u.expiry_date||'9999';
  const t0=performance.now();const ms=mergeSort(units,keyFn);const msT=(performance.now()-t0).toFixed(3);
  const t1=performance.now();const is=insertionSort(units,keyFn);const isT=(performance.now()-t1).toFixed(3);
  const tbl=(label,data,time,complexity)=>`
    <div><div class="section-title">${label} — ${complexity} | ${time} ms</div>
    ${makeTable(['Unit ID','Group','Expires'],data.map(u=>[u.unit_id,u.blood_group,u.expiry_date]))}</div>`;
  document.getElementById('sort-comparison').innerHTML=
    tbl('Merge Sort',ms,msT,'O(n log n)')+tbl('Insertion Sort',is,isT,'O(n²)');
}

// ═══════════════════════════════════════════════════════════════
//  INIT
// ═══════════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded',()=>{
  document.getElementById('i-coldate').value=today();
  const expDef=new Date();expDef.setDate(expDef.getDate()+42);
  document.getElementById('i-expdate').value=expDef.toISOString().slice(0,10);
  document.getElementById('don-date').value=today();
  populateDonorSelect();
  renderDashboard();
});
