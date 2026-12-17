const el=id=>document.getElementById(id);
const chart=echarts.init(el('chart')),detail=echarts.init(el('detail')),scope=el('scope');
for(const key of Object.keys(views))scope.add(new Option(key,key));
function plot(target,x,series,type){
  target.setOption({
    color:['#087469','#df8437'],tooltip:{trigger:'axis',confine:true},legend:{top:12},
    grid:{top:58,bottom:36,left:9,right:18,containLabel:true},
    xAxis:{type:'category',data:x,axisLabel:{hideOverlap:true},boundaryGap:type==='bar'},
    yAxis:{type:'value',scale:type==='line',splitLine:{lineStyle:{color:'#e6eeeb'}}},
    series:Object.entries(series).map(([name,data])=>({type,name,data,showSymbol:data.length<25,areaStyle:type==='line'?{opacity:0.055}:undefined,barMaxWidth:50}))
  },true);
}
function draw(){
 const [dates,stats,lines,[title,x,bars]]=views[scope.value];
 el('period').textContent=dates[0]+' — '+dates.at(-1);
 el('stats').innerHTML=Object.entries(stats).map(([k,v])=>'<div class="item"><small>'+k+'</small><b>'+v+'</b></div>').join('');
 el('headline').textContent=Object.keys(lines).join(' / ');
 el('sub').textContent=title;
 plot(chart,dates,lines,'line');plot(detail,x,bars,'bar');
}
scope.onchange=draw;draw();
window.addEventListener('resize',()=>{chart.resize();detail.resize()});
