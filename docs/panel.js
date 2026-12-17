const el=id=>document.getElementById(id),scope=el('scope');
const charts=['chart','detail'].map(id=>echarts.init(el(id)));
const pct=v=>(v*100).toFixed(2)+'%';
const main='v4.3';
for(const key in models)if(key!==main)scope.add(new Option(key,key));
scope.value='v2';
el('period').textContent=days[0]+' — '+days.at(-1);
function draw(){
 const pair=[main,scope.value],a=models[main][0],b=models[scope.value][0];
 el('stats').innerHTML=['年化收益','最大回撤','夏普','交易笔数'].map((k,i)=>{
   const fmt=x=>i<2?pct(x):i===2?x.toFixed(2):x.toLocaleString();
   return '<div class="item"><small>V4.3 · '+k+'</small><b>'+fmt(a[i])+'</b><small>'+scope.value+'　'+fmt(b[i])+'</small></div>';
 }).join('');
 el('rows').innerHTML=Object.entries(models).reverse().map(([v,[[ret,dd,s,tr,nav]]])=>'<tr style="background:'+(v===main?'#d7eee7':v===scope.value?'#fff0df':'white')+'"><td>'+v+'</td><td>'+pct(ret)+'</td><td>'+pct(dd)+'</td><td>'+s.toFixed(2)+'</td><td>'+tr+'</td><td>'+nav.toFixed(3)+'</td></tr>').join('');
 charts.forEach((chart,i)=>chart.setOption({
  animation:false,color:['#087469','#d4792e'],grid:{left:10,right:18,top:48,bottom:30,containLabel:true},
  legend:{top:9},tooltip:{trigger:'axis',confine:true},xAxis:{type:'category',data:days,boundaryGap:false,axisLabel:{hideOverlap:true}},
  yAxis:{type:'value',scale:true,axisLabel:{formatter:i?'{value}%':'{value}'}},
  series:pair.map((name,j)=>({name,type:'line',data:models[name][i+1],showSymbol:false,lineStyle:{width:j?1.5:2.4},areaStyle:{opacity:0.06}}))
 },true));
}
scope.onchange=draw;draw();echarts.connect(charts);
window.addEventListener('resize',()=>charts.forEach(c=>c.resize()));
