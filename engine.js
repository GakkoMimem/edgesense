/* Deterministic, hardware-informed simulation. No device or network connection. */
(function(root){'use strict';
const H={tx:4.8,rx:3.4,sleep:.0015,txMs:3,rxMs:2,proc:2.2,procMs:12,sensor:1.2,sensorMs:8,board:.005,voltage:3};
const IDS=Array.from({length:12},(_,i)=>`${'ABC'[Math.floor(i/4)]}${String(i%4+1).padStart(2,'0')}`);
const DT=5, END=3600, START=1200;
function clamp(x,a,b){return Math.max(a,Math.min(b,x))}
function config(c={}){const n=(v,d,a,b)=>Number.isFinite(+v)&&v!==''?clamp(+v,a,b):d;return {scenario:['cooling','door','normal'].includes(c.scenario)?c.scenario:'cooling',threshold:n(c.threshold,28,26,32),heartbeat:Math.round(n(c.heartbeat,60,30,180)/5)*5,idle:Math.round(n(c.idle,15,5,30)/5)*5,battery:n(c.battery,1000,200,2400)}}
function temp(i,t,scenario){const base=21.4+Math.floor(i/4)*.55+(i%4)*.29+.33*Math.sin(t/175+i*.9)+.14*Math.sin(t/29+i*2.3);const elapsed=t-START;let heat=0;if(scenario==='cooling'&&elapsed>=0){let intensity=({5:3.4,6:10.2,7:6.9,10:3.1,11:2.0})[i]||0;heat=intensity*clamp(elapsed/420,0,1)*clamp((3000-t)/600,0,1)}if(scenario==='door'&&elapsed>=0){heat=({0:9.0,1:6.2,4:3})[i]||0;heat*=clamp(elapsed/100,0,1)*clamp((1860-t)/300,0,1)}return base+heat}
function simulate(c0,mode){const c=config(c0), nodes=IDS.map((id,i)=>({id,i,last:null,prev:null,alarm:false,over:0,lastTx:-Infinity,lastSample:-Infinity,samples:0,packets:0,alerts:0,charge:0,first:null,cross:null,log:[],series:[]}));
for(let t=0;t<=END;t+=DT){for(const n of nodes){const actual=temp(n.i,t,c.scenario);let sampled=false,sent=false,event='';if(t<END){n.charge+=(H.sleep+H.board)*DT/3600;if(actual>=c.threshold&&n.cross===null)n.cross=t;
const cadence=mode==='fixed'?5:(n.alarm?5:c.idle);
if(t-n.lastSample>=cadence){sampled=true;n.samples++;n.lastSample=t;n.prev=n.last;n.last=actual;n.charge+=(H.proc*H.procMs+H.sensor*H.sensorMs)/3600000;const was=n.alarm;n.over=actual>=c.threshold?n.over+1:0;if(n.over>=2)n.alarm=true;else if(actual<c.threshold-.5)n.alarm=false;
if(!was&&n.alarm){n.alerts++;if(n.first===null)n.first=t;event='Alarm raised'}else if(was&&!n.alarm)event='Alarm cleared';
if(mode==='fixed'||event||n.alarm||t-n.lastTx>=c.heartbeat){sent=true;n.packets++;n.lastTx=t;n.charge+=(H.tx*H.txMs+H.rx*H.rxMs)/3600000;n.log.push({t,temp:n.last,kind:event||(n.alarm?'Alarm telemetry':'Heartbeat')})}}
}n.series.push({t,actual,reading:n.last,alarm:n.alarm,sampled,sent,charge:n.charge,packets:n.packets,samples:n.samples,lastTx:n.lastTx,first:n.first,cross:n.cross})}}
return {c,mode,nodes,packets:nodes.reduce((a,n)=>a+n.packets,0),charge:nodes.reduce((a,n)=>a+n.charge,0),samples:nodes.reduce((a,n)=>a+n.samples,0)}}
function snapshot(run,t){const idx=clamp(Math.floor(t/DT),0,END/DT);return run.nodes.map(n=>({...n.series[idx],id:n.id,i:n.i}))}
function metrics(run,t){const s=snapshot(run,t);return {packets:s.reduce((a,n)=>a+n.packets,0),charge:s.reduce((a,n)=>a+n.charge,0),samples:s.reduce((a,n)=>a+n.samples,0),alerts:s.filter(n=>n.alarm).length,avg:s.reduce((a,n)=>a+n.actual,0)/s.length,peak:Math.max(...s.map(n=>n.actual))}}
function life(run,i){const q=run.nodes[i].charge;return run.c.battery*.8/(q*24*365.25)}
function optimize(c0,budget=20){const c=config(c0),fixed=simulate(c,'fixed'),results=[];for(const idle of [5,10,15,20,25,30])for(const heartbeat of [30,60,90,120,180]){const r=simulate({...c,idle,heartbeat},'adaptive');let lags=r.nodes.filter((n,i)=>fixed.nodes[i].first!==null).map(n=>n.first===null?Infinity:n.first-n.cross);let worst=lags.length?Math.max(...lags):0;results.push({idle,heartbeat,charge:r.charge,packets:r.packets,worst,feasible:worst<=budget,detected:lags.filter(Number.isFinite).length,required:lags.length});}const best=results.filter(x=>x.feasible).sort((a,b)=>a.charge-b.charge||a.worst-b.worst||a.packets-b.packets)[0]||null;return {best,results,budget};}
const api={H,IDS,DT,END,START,config,temp,simulate,snapshot,metrics,life,optimize};if(typeof module!=='undefined')module.exports=api;else root.Edge=api;
})(typeof globalThis!=='undefined'?globalThis:this);
