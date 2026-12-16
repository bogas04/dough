const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync('src/app.js', 'utf8').split("window.addEventListener('hashchange'")[0];
function app() {
  const context = vm.createContext({ structuredClone, Intl, Date, Number, Math, Set, String, JSON, Array, Object, console, alert: () => {}, crypto: require('node:crypto').webcrypto });
  vm.runInContext(source + `\nglobalThis.api={validBackup, groupAmount, ungroup, compactMoney, formatRunway, convert, value, xirr, pendingOccurrences, save, read, setData(x){data=x}, getData(){return data}, setDb(x){db=x}, setRevision(x){storageRevision=x}, setSaved(x){savedData=x}};`, context);
  return context.api;
}
const seed = () => JSON.parse(fs.readFileSync('seed.json', 'utf8'));
test('demo backup validates; malformed data and duplicate IDs are rejected', () => {
  const a = app(), x = seed();
  assert.equal(a.validBackup(x), true);
  x.assets.push({...x.assets[0]});
  assert.equal(a.validBackup(x), false);
  const y = seed(); y.settings.rates.EUR = 0;
  assert.equal(a.validBackup(y), false);
  const z = seed(); z.cashflows.push({asset_id:'missing',amount:-100,date:'2026-01-01'});
  assert.equal(a.validBackup(z), false);
});
test('Indian and international monetary grouping preserves decimal input', () => {
  const a = app();
  assert.equal(a.groupAmount('12345678.90','INR'), '1,23,45,678.90');
  assert.equal(a.groupAmount('12345678.90','EUR'), '12,345,678.90');
  assert.equal(a.groupAmount('12.3.4','INR'), null);
  assert.equal(a.ungroup('1,23,456.78'), '123456.78');
});
test('runway and compact money use clear units', () => {
  const a = app();
  assert.equal(a.formatRunway(44.9), '3y8m');
  assert.equal(a.formatRunway(null), '—');
  assert.equal(a.formatRunway(72), '6 years');
  assert.equal(a.formatRunway(.5), '15 days');
  assert.equal(a.compactMoney(47476682,'INR'), '₹4.75 Cr');
  assert.equal(a.compactMoney(1234567,'EUR'), '€1.23M');
});
test('returns require cash flow signs and enough elapsed time', () => {
  const a=app();
  assert.equal(a.xirr([{date:'2025-01-01',amount:100},{date:'2026-01-01',amount:200}]),null);
  assert.equal(a.xirr([{date:'2026-01-01',amount:-100},{date:'2026-01-02',amount:110}]),null);
  assert.ok(Math.abs(a.xirr([{date:'2025-01-01',amount:-100},{date:'2026-01-01',amount:110}])-.1)<0.00001);
});
test('scheduled occurrences clamp month ends and exclude confirmed items', () => {
  const a=app();const d=seed();d.monthly_items=[{id:'test',name:'Rent',kind:'expense',currency:'INR',amount:100,start_date:'2024-01-31'}];d.occurrences=[{schedule_id:'test',date:'2024-02-29'}];a.setData(d);
  const dates=Array.from(a.pendingOccurrences(),x=>x.date);
  assert.ok(dates.includes('2024-01-31'));assert.ok(dates.includes('2024-03-31'));assert.ok(!dates.includes('2024-02-29'));
});
test('persistent save rejects stale writers without overwriting stored data', async () => {
  const a=app();let stored={revision:1,data:{name:'newer'}};
  const db={transaction(){let tx={error:null,objectStore(){return {get(){const req={};queueMicrotask(()=>{req.result=stored.revision;req.onsuccess()});return req},put(v,k){stored[k]=structuredClone(v)}}},abort(){queueMicrotask(()=>tx.onabort())}};return tx}};
  a.setDb(db);a.setData({name:'stale edit'});a.setSaved({name:'original'});a.setRevision(0);
  await assert.rejects(a.save(),/Another tab/);assert.equal(stored.data.name,'newer');assert.equal(a.getData().name,'original');
});
test('public deployment and tracked demo do not contain the private seed', () => {
  const workflow=fs.readFileSync('.github/workflows/pages.yml','utf8');const ignore=fs.readFileSync('.gitignore','utf8');
  assert.match(workflow,/seed\.json/);assert.doesNotMatch(workflow,/seed-private\.json/);assert.match(ignore,/seed-private\.json/);
});
test('JSON backup round-trip retains itemized assets and monthly entries', () => {
  const a=app();const original=seed();original.assets[0].items=[{name:'Example item',value:123.45}];original.occurrences=[{schedule_id:'demo-rent',date:'2026-01-01',name:'Rent',kind:'expense',amount:25000,currency:'INR'}];
  const restored=JSON.parse(JSON.stringify(original));assert.equal(a.validBackup(restored),true);assert.deepEqual(restored.assets[0].items,original.assets[0].items);assert.deepEqual(restored.monthly_items,original.monthly_items);
});
test('successful save commits data and revision as one transaction', async () => {
  const a=app();let stored={revision:2,data:{name:'old'}};
  const db={transaction(){let writes={};const tx={objectStore(){return {get(){const req={};queueMicrotask(()=>{req.result=stored.revision;req.onsuccess();Object.assign(stored,writes);tx.oncomplete()});return req},put(value,key){writes[key]=structuredClone(value)}}},abort(){queueMicrotask(()=>tx.onabort())}};return tx}};
  a.setDb(db);a.setData({name:'updated'});a.setSaved({name:'old'});a.setRevision(2);await a.save();assert.equal(stored.data.name,'updated');assert.equal(stored.revision,3);
});
