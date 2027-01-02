import"./modulepreload-polyfill-B5Qt9EMX.js";import{G as k,p as x,j as G,k as P,l as M,m as F,n as C,o as H,q as T}from"./sandbox-aHrgqV1Z.js";function R(e,t){e.innerHTML=`
    <div id="playUi" hidden>
      <div class="topbar">
        <div class="tools">
          <button id="btnGestures" type="button">所作の見本</button>
          <button id="btnHelp" type="button">操作</button>
          <button id="btnBgm" type="button">BGM</button>
          <button id="btnReset" type="button">並べ直す</button>
        </div>
      </div>
      <aside class="panel" id="gesturePanel" hidden>
        <h2>所作の見本</h2>
        <div class="gestures" id="gestures"></div>
      </aside>
      <div class="help" id="helpPanel" hidden>
        <strong>操作</strong><br>
        一本指の短いタップでめくる。280ms 以内、動き 7px 以内。<br>
        角や縁を押して離してもめくる。縁は、見えている面の外周。<br>
        胴を押して動かすと掴む。縁から大きく払っても掴む。<br>
        動かさずに離せば、胴でもめくる。<br>
        中央寄りで離すと、表を上にして置く。手前で離すと、自分向きに立てる。<br>
        自分の手牌の上で離すと、下に立ち牌が2枚あるときだけ、牌面を自分へ向けて渡して置く。支えがなければ、自分向きに立てる。<br>
        手牌の列へは吸い寄せない。理牌もしない。牌を寄せるは、並びを変えずに隙間だけを詰める。<br>
        二本目の指は無視する。画面の回転と拡大はしない。<br>
        横向きのほうが見やすい。
      </div>
      <button id="btnGather" class="gather" type="button">牌を寄せる</button>
      <div class="status" id="status">牌遊び</div>
    </div>
  `;const r=e.querySelector("#playUi"),u=document.querySelector(".site-back"),m=e.querySelector(".topbar");u&&m&&m.prepend(u);const i=e.querySelector("#status"),w=e.querySelector("#gestures"),p=e.querySelector("#gesturePanel"),c=e.querySelector("#helpPanel"),h=e.querySelector("#btnBgm");let s="";for(const o of k){if(o.group!==s){s=o.group;const l=document.createElement("div");l.className="group",l.textContent=s,w.appendChild(l)}const a=document.createElement("button");a.type="button",a.dataset.gid=o.id,a.innerHTML=`${o.name}<small>${o.hint}</small>`,a.onclick=()=>t.playGesture(o.id),w.appendChild(a)}return e.querySelector("#btnGather").onclick=()=>t.gatherHand?.(),e.querySelector("#btnGestures").onclick=()=>{p.hidden=!p.hidden,p.hidden||(c.hidden=!0)},e.querySelector("#btnHelp").onclick=()=>{c.hidden=!c.hidden,c.hidden||(p.hidden=!0)},h.onclick=()=>t.cycleBgm(),e.querySelector("#btnReset").onclick=()=>t.resetTable(),{showPlay(){r.hidden=!1},setStatus(o){i.textContent!==o&&(i.textContent=o)},setBgmLabel(o){h.textContent=o}}}const b=document.getElementById("view"),I=document.getElementById("hud"),A=document.getElementById("boot"),S=document.getElementById("bootFill"),B=document.getElementById("bootPct"),g=document.getElementById("bootLabel"),L=document.getElementById("startBtn");function D(){return new Promise(e=>requestAnimationFrame(()=>requestAnimationFrame(e)))}async function d(e,t){const r=Math.max(0,Math.min(100,Math.round(e*100)));S&&(S.style.width=`${r}%`),B&&(B.textContent=`${r}%`),t&&g&&(g.textContent=t),window.__srLoad={pct:r,label:t},await D()}function z(){const e=t=>{t.target?.closest?.(".panel, .help")||t.preventDefault()};document.addEventListener("touchmove",e,{passive:!1}),document.addEventListener("gesturestart",t=>t.preventDefault()),document.addEventListener("gesturechange",t=>t.preventDefault()),document.addEventListener("contextmenu",t=>t.preventDefault()),window.addEventListener("wheel",t=>{t.target?.closest?.(".panel, .help")||t.preventDefault()},{passive:!1})}function v(e,t){if(t?.gesture)return;(e.aspect||1)<1?(e.fov=48,e.position.set(0,72,128),e.lookAt(0,0,6)):(e.fov=42,e.position.set(0,36,60),e.lookAt(0,1.4,14)),e.updateProjectionMatrix()}async function $(){z(),await d(.02,"卓");const e={volume:70,mute:!1,bgm:0},t=x(e),r=G(t,e),u=P(b,{pixelRatioCap:1.25,softShadows:!1,antialias:!0,powerPreference:"low-power"});await d(.08,"描画");const{scene:m,camera:i,composer:w,ssao:p,render:c}=M(u,{shadowMapSize:1024,shadowRadius:1.4,ssao:!1});await d(.16,"卓の組み立て");const h=await F(m,{meshopt:!0});await d(.42,"手"),await C(async(n,y)=>{await d(.42+n*.42,y)}),await d(.86,"牌");const s=new H(m,i,b,t,h);await s.dealYielding(s.seed,async n=>{await d(.86+n*.1,"配牌")}),await d(.98,"配牌");const o=R(I,{playGesture(n){s.playGesture(n)},gatherHand(){t.init(),t.resume(),s.gatherHand()},cycleBgm(){t.init(),t.resume();const n=r.cycle();o.setBgmLabel(n?`BGM ♪${n}`:"BGM")},resetTable(){s.gesture=null,document.body.classList.remove("gesturing"),s.reset(s.seed+1),v(i,s)}});function a(){T(u,i,b,w,p),v(i,s)}window.addEventListener("resize",a),window.addEventListener("orientationchange",()=>setTimeout(a,80)),window.visualViewport?.addEventListener("resize",a),b.addEventListener("webglcontextlost",n=>{n.preventDefault(),window.__sr&&(window.__sr.paused=!0)}),b.addEventListener("webglcontextrestored",()=>location.reload()),document.addEventListener("visibilitychange",()=>{window.__sr&&(window.__sr.paused=document.hidden,document.hidden||(t.unlock(),r.refresh(),a()))}),a();let l=performance.now();function E(n){const y=Math.min(.12,Math.max(.001,(n-l)/1e3));l=n;try{s.update(y),v(i,s),o.setStatus(s.status),c()}catch(f){window.__sr.lastError=String(f&&f.stack||f),console.error(f)}window.__sr&&(window.__sr.frames=(window.__sr.frames||0)+1)}function _(n){window.__sr?.paused||E(n),requestAnimationFrame(_)}window.__sr={sandbox:s,scene:m,camera:i,renderer:u,render:c,ready:!0,paused:!1,step(n=1/60){l=performance.now()-n*1e3,E(performance.now())}},await d(1,"用意できました"),L.hidden=!1,requestAnimationFrame(_);const q=async()=>{t.init(),t.resume(),r.refresh();try{!document.fullscreenElement&&document.documentElement.requestFullscreen&&await document.documentElement.requestFullscreen()}catch{}A.classList.add("hidden"),o.showPlay(),a()};L.addEventListener("click",q),"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>{})}$().catch(e=>{g&&(g.textContent="読み込みに失敗しました"),console.error(e)});
