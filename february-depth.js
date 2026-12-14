/* USDC/USDT Uniswap V3, 0.01% pool. UTC day and hour, closing deviation (bp),
   then start-of-hour USDT amounts per ascending tick, +5 through +17.
   Rebuild with build_explorer.py from the poster source archive. */
(() => {
  const hours = [[3,12,6.4272,2313785.88707,2138767.03955,506605.15786,299277.58319,194401.08628,176475.17922,133592.21399,122680.35256,39417.13189,34835.25851,34304.64824,34099.35539,31278.30613],[3,13,6.61421,2172508.06945,2280276.44278,506584.08096,299256.50524,194380.00728,176454.85928,133571.89304,122660.0306,39417.13189,34835.25851,34304.64824,34099.35539,31278.30613],[3,14,6.61118,2172508.06945,2280276.44278,506584.08096,299256.50524,194380.00728,176454.85928,133571.89304,122660.0306,39417.13189,34835.25851,34304.64824,34099.35539,31278.30613],[3,15,6.6823,2172508.06945,2280276.44278,506584.08096,299256.50524,194380.00728,176454.85928,133571.89304,122660.0306,39417.13189,34835.25851,34304.64824,34099.35539,31278.30613],[3,16,6.60096,2172059.67529,2279828.02619,506135.64196,298808.04381,193931.52343,176006.35301,133571.89304,122660.0306,39417.13189,34835.25851,34304.64824,34099.35539,31278.30613],[3,17,6.83133,2172059.67529,2279828.02619,506135.64196,298808.04381,193931.52343,176006.35301,133571.89304,122660.0306,39417.13189,34835.25851,34304.64824,34099.35539,31278.30613],[3,18,7.6597,2313428.72293,2138576.49162,506192.48347,298864.88816,193953.45502,176028.2857,133571.89304,122660.0306,39417.13189,34835.25851,34304.64824,34099.35539,31278.30613],[3,19,7.90468,1967709.16822,2335469.20001,1725317.59046,298864.88816,193953.45502,176028.2857,133571.89304,122660.0306,39417.13189,34835.25851,34304.64824,34099.35539,31278.30613],[3,20,8.70882,1967310.45252,2335070.46438,1724918.83489,298466.11265,193554.65958,175629.47031,133194.9915,122283.11021,39417.13189,34835.25851,34304.64824,34099.35539,31278.30613],[3,21,8.60049,889540.06837,2131452.64516,1808222.23863,1514580.01898,193592.48174,175667.29436,133232.81744,122320.93804,39454.96161,34873.09013,34304.64824,34099.35539,31278.30613],[3,22,9.85206,883941.87503,2125854.17192,1802623.48548,1508980.98589,187993.16871,170120.64449,127685.89023,122320.93804,39454.96161,34873.09013,34304.64824,34099.35539,31278.30613],[3,23,10.8951,883941.87503,1855386.76822,1331441.83744,1298109.29386,1133890.74962,170120.64449,127685.89023,122320.93804,39454.96161,34873.09013,34304.64824,34099.35539,31278.30613],[4,0,11.58541,857161.14095,1687979.17006,1164025.86911,956731.16466,1193907.02934,813952.63808,127815.13865,122450.19292,39584.22295,35002.35793,34471.75601,34266.47151,31445.43061],[4,1,11.52555,857161.14095,1044405.13966,1165496.7802,958202.14929,853323.68219,1016124.49112,892365.99084,122450.19292,39584.22295,35002.35793,34471.75601,34266.47151,31445.43061],[4,2,11.24796,857245.59254,844531.89014,965613.53727,958286.61355,1053574.02773,1216310.80561,892376.42077,122460.62336,39594.65392,35012.78941,34482.18802,34276.90405,31455.86367],[4,3,11.13659,857458.93877,824688.60471,961814.95748,954487.84385,1049775.06808,1232572.30988,908638.73808,122674.58094,39808.62219,35226.76838,34696.17769,34490.90441,31669.87474],[4,4,11.0748,857458.93877,824688.60471,961814.95748,954487.84385,1049775.06808,1232572.30988,908638.73808,122674.58094,39808.62219,35226.76838,34696.17769,34490.90441,31669.87474],[4,5,10.97461,857458.93877,824688.60471,961814.95748,954487.84385,1049775.06808,1232572.30988,908638.73808,122674.58094,39808.62219,35226.76838,34696.17769,34490.90441,31669.87474],[4,6,10.88152,857458.93877,824688.60471,961814.95748,954487.84385,1049775.06808,1373938.82616,789294.02715,122674.58094,39808.62219,35226.76838,34696.17769,34490.90441,31669.87474],[4,7,9.62041,857458.93877,824688.60471,961814.95748,954487.84385,1049775.06808,1373938.82616,789294.02715,122674.58094,39808.62219,35226.76838,34696.17769,34490.90441,31669.87474],[4,8,9.5296,857458.93877,824688.60471,961814.95748,954487.84385,1049775.06808,1373938.82616,789294.02715,122674.58094,37814.77341,35226.76838,34696.17769,34490.90441,31669.87474],[4,9,11.52715,857444.96783,824674.63307,961800.98514,954473.87081,1191059.87935,1232593.25278,789314.97111,122695.52594,37835.71946,35226.76838,34696.17769,34490.90441,31669.87474],[4,10,11.41107,857444.96783,824674.63307,961800.98514,954473.87081,1049796.00995,1278589.79346,789314.97111,122695.52594,37835.71946,35226.76838,34696.17769,34490.90441,31669.87474],[4,11,11.49169,857444.96783,824674.63307,316723.86575,949274.4282,1044596.30737,1026692.56893,1126178.82306,762733.44416,37835.71946,35226.76838,34696.17769,34490.90441,31669.87474],[4,12,12.86452,857444.96783,824674.63307,316723.86575,949274.4282,1044596.30737,1026692.56893,1126178.82306,762733.44416,37835.71946,35226.76838,34696.17769,34490.90441,31669.87474],[4,13,12.83827,857444.96783,824674.63307,316723.86575,949274.4282,1044596.30737,1026692.56893,1126178.82306,762733.44416,37835.71946,35226.76838,34696.17769,34490.90441,31669.87474],[4,14,11.98836,857444.96783,824674.63307,316723.86575,949274.4282,1044596.30737,1026692.56893,984838.00889,904059.45991,36838.4157,35226.76838,34696.17769,34490.90441,31669.87474],[4,15,13.00002,857444.96783,824674.63307,316723.86575,949274.4282,1044596.30737,1026692.56893,984838.00889,904059.45991,36838.4157,35226.76838,34696.17769,34490.90441,31669.87474],[4,16,14.84944,857444.96783,824674.63307,316723.86575,949274.4282,1044596.30737,1026692.56893,784114.74857,1104804.58759,36838.4157,35226.76838,34696.17769,34490.90441,31669.87474],[4,17,16.82521,871165.35023,838395.70147,330445.62019,847927.89686,743078.83178,925340.02906,882943.03483,661366.6425,575536.46514,190086.58112,48423.42165,48218.83472,45438.36202]];
  const alertHour=24, onset=29;
  const fmt = n => n.toLocaleString('en-US');
  const label = i => hours[i][0]+' Feb, '+String(hours[i][1]).padStart(2,'0')+':00';
  const blue='#185da9', red='#b61640', ink='#102744', grey='#596b81', rule='#d5dfeb';
  const line = (x,y,x2,y2,stroke=rule,width=1,dash='') =>
    '<line x1="'+x+'" y1="'+y+'" x2="'+x2+'" y2="'+y2+'" stroke="'+stroke+'" stroke-width="'+width+'" stroke-dasharray="'+dash+'"/>';
  const text = (x,y,t,fill=grey,anchor='middle',bold=400) =>
    '<text x="'+x+'" y="'+y+'" fill="'+fill+'" font-weight="'+bold+'" text-anchor="'+anchor+'">'+t+'</text>';
  const dot = (x,y,col,r) =>
    '<circle cx="'+x+'" cy="'+y+'" fill="'+col+'" r="'+r+'" stroke="white" stroke-width="1.7"/>';
  const stroke = (points,col,width,dash='') =>
    '<polyline points="'+points.map(p=>p.join(',')).join(' ')+'" stroke="'+col+'" stroke-width="'+width+'" stroke-linejoin="round" fill="none" stroke-dasharray="'+dash+'"/>';
  class DepegHistory extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      const root=this.attachShadow({mode:'open'});
      root.innerHTML=`
        <style>
          :host{display:block;color:${ink};font:16px/1.45 "Helvetica Neue",Helvetica,Arial,sans-serif;--blue:${blue};--red:${red};font-variant-numeric:tabular-nums;container-type:inline-size}
          *{box-sizing:border-box}
          p,h2,h3{margin:0} h2{font-size:clamp(21px,3cqw,29px);font-weight:550;letter-spacing:-.03em}
          section{padding-block:20px;border-block:1px solid #c9d6e5}
          .top,.jump,.head,.slider{display:flex;align-items:center;justify-content:space-between;gap:12px}
          .top,.head{flex-wrap:wrap}
          .head{margin:17px 0 2px;color:${grey};font-size:14px;gap:2px 10px}
          output{color:var(--blue);font-weight:600;font-size:17px}
          button{background:#fff;color:var(--blue);line-height:1.25;font-family:inherit; font-size:14px;font-weight:500;cursor:pointer;min-height:40px;padding:8px 13px;border:1px solid #b5c8de;border-radius:4px}
          button:hover:not(:disabled),button[aria-pressed=true]{color:white;background:var(--blue);border-color:var(--blue)}
          button:disabled{opacity:.42;cursor:default}
          button:focus-visible,input:focus-visible,summary:focus-visible{outline:3px solid #478ce0;outline-offset:3px}
          .jump{gap:6px;flex-wrap:wrap}
          input{flex:1;min-width:40px;cursor:pointer;accent-color:var(--blue);height:40px;margin:0}
          .slider button{padding:0;width:42px;font-size:22px}
          .plots{display:grid;grid-template-columns:1fr 1fr;gap:4%;margin-top:16px}
          .plot{min-width:0}
          svg{display:block;width:100%;height:auto;overflow:visible;font-size:15px}
          h3{font-weight:600;font-size:16px;line-height:1.35}
          .readout{font-size:15px;color:${grey};border-top:1px solid #d5dfeb;padding-top:10px}
          b{color:var(--blue);font-weight:600}.thin{color:var(--red)}
          details{margin-top:18px;font-size:14px;color:${grey}}
          details p{max-width:95ch;margin-top:8px}
          summary{color:var(--blue);font-weight:500;cursor:pointer}
          @container (max-width:755px){
            section{padding-block:14px}.top{align-items:flex-start} .jump{width:100%;gap:5px}
            .jump button{flex:1;font-size:13px;padding:7px 4px;line-height:1.2}
            .head{margin-top:12px;font-size:13px}output{font-size:15px}
            .plots{grid-template-columns:1fr;gap:20px}.readout{font-size:14px}
            .plot{max-width:540px;width:100%;margin-inline:auto}
            h3{font-size:15px}svg{font-size:16px}
          }
        </style>
        <section aria-label="Hourly liquidity and price around the February depeg">
          <div class="top">
            <h2>The 4 February 2026 depeg</h2>
            <div class="jump" role="group" aria-label="Select an hour on 4 February">
              <button data-index="20">08:00</button><button data-index="24">12:00 alert</button>
              <button data-index="28">16:00</button><button data-index="29">17:00 depeg</button>
            </div>
          </div>
          <div class="head"><output id="hour" for="slider"></output><span id="phase"></span></div>
          <div class="slider">
            <button type="button" aria-label="Previous hour" id="prev">←</button>
            <input id="slider" type="range" min="0" max="29" value="24" step="1" aria-label="Select a UTC hour from 3 to 4 February 2026">
            <button type="button" aria-label="Next hour" id="next">→</button>
          </div>
          <div class="plots">
            <div class="plot">
              <h3>USDT needed to move up one tick</h3>
              <svg id="depth" viewBox="0 0 446 252" role="img"></svg>
              <p class="readout" id="levels"></p>
            </div>
            <div class="plot">
              <h3>USDC price in USDT, basis points from parity</h3>
              <svg id="price" viewBox="0 0 446 252" role="img"></svg>
              <p class="readout" id="quote"></p>
            </div>
          </div>
          <details>
            <summary>How to read the charts and the five-hour warning</summary>
            <p>Each bar shows the input for a full upward tick in the Uniswap V3 USDC/USDT pool at that hour’s opening, before fees. One tick is about one basis point (0.01%). The dark blue bar covers +12 to +13. The two crimson bars cover +13 to +15. The scale stays fixed as you move through time.</p>
            <p>The historical price chart shows hourly closes indexed by the start of each UTC hour. The dashed grey segment shows later observations. The paper measures the lead from alert hour to onset hour, before the one-hour data lag. A new depeg begins when the absolute deviation reaches 15 bp after 24 hours below that threshold.</p>
            <p>SCQF uses price history, the size of trades needed to move the quote, and the shape of liquidity around parity. The warning score is the largest hourly probability of a deviation of at least 15 bp in either direction at horizons of 2 to 24 hours. Here an exit costs 10% of the loss it could avoid.</p>
            <p>We reconstructed the alert timing from the recorded event paths and per-run evaluation totals. Each run had a unique match. All six full-model runs and one of six runs without local curve shape flagged this episode five hours ahead. These are repeated fits for one event. The comparison tests the whole group of curve features and cannot isolate a single tick as the trigger.</p>
          </details>
        </section>`;
      const get = id=>root.getElementById(id);
      const slider=get('slider');
      function draw(i) {
        const [,,close,...depth]=hours[i];
        const stamp=label(i)+' UTC';
        const phase=i===alertHour?'Alert hour':i===onset?'Depeg hour':i<alertHour?(alertHour-i)+' h before alert':(i-alertHour)+' h after alert';
        get('hour').textContent=stamp;
        get('phase').textContent=phase;
        slider.value=i;
        slider.setAttribute('aria-valuetext',stamp+', '+phase);
        get('prev').disabled=i===0;
        get('next').disabled=i===onset;
        root.querySelectorAll('[data-index]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.index===i)));
        const x=k=>50+(k-5)*29, y=v=>207-v/2500000*177;
        let bars='';
        for(let v=0;v<=2500000;v+=500000) bars+=line(50,y(v),427,y(v))+text(42,y(v)+5,v?v/1e6+'m':'0',grey,'end');
        depth.forEach((v,j)=>{
          const k=j+5;
          const col=k===12?blue:k===13||k===14?red:'#8cb4dc';
          bars+='<rect x="'+(x(k)+1.2)+'" y="'+y(v)+'" width="26.6" height="'+(207-y(v))+'" fill="'+col+'"><title>+'+k+' to +'+(k+1)+' ticks · '+fmt(Math.round(v))+' USDT</title></rect>';
        });
        for(const k of [5,7,9,11,13,15,18]) bars+=text(x(k),226,'+'+k,k===13||k===15?red:grey);
        bars+=text(238,247,'Ticks above parity')+line(50,207,427,207,grey);
        get('depth').innerHTML=bars;
        const levelText='<b>'+fmt(Math.round(depth[7]))+' USDT</b> for +12 to +13 ticks. <b class="thin">'+fmt(Math.round(depth[8]+depth[9]))+' USDT</b> for the next two ticks combined.';
        get('levels').innerHTML=levelText;
        get('depth').setAttribute('aria-label',stamp+'. '+get('levels').textContent);
        const X=j=>34+j*13.4, Y=v=>207-v*8.85;
        let path='<rect x="34" y="30" width="388.6" height="44.25" fill="#fcebf0"/>';
        for(const v of [0,5,10,15,20]) path+=line(34,Y(v),422.6,Y(v),v===15?red:rule,1,v===15?'5 4':'')+text(26,Y(v)+5,v,v===15?red:grey,'end');
        path+=text(44,Y(15)-11,'15 bp threshold',red,'start',500);
        const pts=hours.map((r,j)=>[X(j),Y(r[2])]);
        path+=line(X(alertHour),30,X(alertHour),207,blue,1.3,'4 3')+text(X(alertHour)-6,19,'Alert',blue,'end',600);
        path+=text(X(29),19,'Depeg',red,'end',600);
        path+=stroke(pts.slice(i),'#8f9eae',2.4,'4 4')+stroke(pts.slice(0,i+1),blue,3.2);
        path+=dot(...pts[alertHour],blue,4.8)+dot(...pts[29],red,4.8);
        path+=line(X(i),Y(close)+4,X(i),207,ink,1.3)+dot(...pts[i],i===29?red:ink,6.6);
        for(const j of [0,6,12,18,24,29]) path+=text(X(j),226,label(j).slice(-5),j===24?blue:j===29?red:grey);
        path+=text(X(3),247,'3 Feb')+text(X(20),247,'4 Feb (UTC)')+line(X(12),30,X(12),207,grey,.8,'2 5');
        get('price').innerHTML=path;
        get('quote').innerHTML='<b>+'+close.toFixed(2)+' bp</b> at the hourly close, '+Math.abs(close-15).toFixed(2)+' bp '+(close>=15?'above':'below')+' the depeg threshold.';
        get('price').setAttribute('aria-label',stamp+'. '+get('quote').textContent);
      }
      get('prev').onclick=()=>draw(Math.max(0,+slider.value-1));
      get('next').onclick=()=>draw(Math.min(onset,+slider.value+1));
      root.querySelectorAll('[data-index]').forEach(b=>b.onclick=()=>draw(+b.dataset.index));
      slider.oninput=()=>draw(+slider.value);
      draw(alertHour);
    }
  }
  if (!customElements.get('depeg-history')) customElements.define('depeg-history',DepegHistory);
})();
