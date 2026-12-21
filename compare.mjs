// Run from the repository root with node compare.mjs quotes.json
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const html=readFileSync('preview.html','utf8');
const calc=runInNewContext(html.split('<script id="order-cost">')[1].split('</script>')[0]+'\norderCost');
const offers=JSON.parse(readFileSync(process.argv[2],'utf8'));
if(!Array.isArray(offers)||!offers.length)throw Error('Expected a nonempty array of quotes');
const money=n=>'$'+(Math.round(n)/100).toFixed(2);
const results=offers.map(q=>{
 const cost=calc(q);
 if(!cost){
  process.exitCode=1;
  return {seller:q.seller,status:'Incomplete or mismatched checkout',price:Infinity};
 }
 const {total,tax,perUnit,estimated}=cost;
 return {seller:q.seller,status:estimated?'Estimate':'Checked',order:money(total),tax:money(tax),each:money(perUnit),price:perUnit};
});
const comparable=offers.every(q=>['order','date','state','zip','mode','units','spec','unit'].every(k=>q[k]&&q[k]===offers[0][k]));
if(!comparable||results.some(r=>r.status!=='Checked')){
 console.log('No confirmed price ranking. Check missing charges, estimates and order differences.');
 process.exitCode=1;
}else results.sort((a,b)=>a.price-b.price);
console.table(results.map(({price,...row})=>row));
