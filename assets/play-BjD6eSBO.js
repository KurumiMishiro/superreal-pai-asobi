import"./modulepreload-polyfill-B5Qt9EMX.js";import{G as x,p as k,j as G,k as P,l as M,m as F,n as C,o as R,q as T}from"./sandbox-BOE5EKNE.js";function H(t,e){t.innerHTML=`
    <div id="playUi" hidden>
      <div class="topbar">
        <div class="brand">
          <h1>牌遊び SuperReal v24</h1>
          <p>手で並べ、理牌はしません</p>
        </div>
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
      <p class="credit play-credit">牌画提供：YUKITO WORKS</p>
    </div>
  `;const a=t.querySelector("#playUi"),c=t.querySelector("#status"),l=t.querySelector("#gestures"),r=t.querySelector("#gesturePanel"),u=t.querySelector("#helpPanel"),w=t.querySelector("#btnBgm");let m="";for(const o of x){if(o.group!==m){m=o.group;const d=document.createElement("div");d.className="group",d.textContent=m,l.appendChild(d)}const n=document.createElement("button");n.type="button",n.dataset.gid=o.id,n.innerHTML=`${o.name}<small>${o.hint}</small>`,n.onclick=()=>e.playGesture(o.id),l.appendChild(n)}return t.querySelector("#btnGather").onclick=()=>e.gatherHand?.(),t.querySelector("#btnGestures").onclick=()=>{r.hidden=!r.hidden,r.hidden||(u.hidden=!0)},t.querySelector("#btnHelp").onclick=()=>{u.hidden=!u.hidden,u.hidden||(r.hidden=!0)},w.onclick=()=>e.cycleBgm(),t.querySelector("#btnReset").onclick=()=>e.resetTable(),{showPlay(){a.hidden=!1},setStatus(o){c.textContent!==o&&(c.textContent=o)},setBgmLabel(o){w.textContent=o}}}const b=document.getElementById("view"),I=document.getElementById("hud"),A=document.getElementById("boot"),S=document.getElementById("bootFill"),B=document.getElementById("bootPct"),f=document.getElementById("bootLabel"),L=document.getElementById("startBtn");function D(){return new Promise(t=>requestAnimationFrame(()=>requestAnimationFrame(t)))}async function i(t,e){const a=Math.max(0,Math.min(100,Math.round(t*100)));S&&(S.style.width=`${a}%`),B&&(B.textContent=`${a}%`),e&&f&&(f.textContent=e),window.__srLoad={pct:a,label:e},await D()}function z(){const t=e=>{e.target?.closest?.(".panel, .help")||e.preventDefault()};document.addEventListener("touchmove",t,{passive:!1}),document.addEventListener("gesturestart",e=>e.preventDefault()),document.addEventListener("gesturechange",e=>e.preventDefault()),document.addEventListener("contextmenu",e=>e.preventDefault()),window.addEventListener("wheel",e=>{e.target?.closest?.(".panel, .help")||e.preventDefault()},{passive:!1})}function y(t,e){if(e?.gesture)return;(t.aspect||1)<1?(t.fov=48,t.position.set(0,72,128),t.lookAt(0,0,6)):(t.fov=42,t.position.set(0,36,60),t.lookAt(0,1.4,14)),t.updateProjectionMatrix()}async function U(){z(),await i(.02,"卓");const t={volume:70,mute:!1,bgm:0},e=k(t),a=G(e,t),c=P(b,{pixelRatioCap:1.25,softShadows:!1,antialias:!0,powerPreference:"low-power"});await i(.08,"描画");const{scene:l,camera:r,composer:u,ssao:w,render:m}=M(c,{shadowMapSize:1024,shadowRadius:1.4,ssao:!1});await i(.16,"卓の組み立て");const o=await F(l,{meshopt:!0});await i(.42,"手"),await C(async(s,v)=>{await i(.42+s*.42,v)}),await i(.86,"牌");const n=new R(l,r,b,e,o);await n.dealYielding(n.seed,async s=>{await i(.86+s*.1,"配牌")}),await i(.98,"配牌");const d=H(I,{playGesture(s){n.playGesture(s)},gatherHand(){e.init(),e.resume(),n.gatherHand()},cycleBgm(){e.init(),e.resume();const s=a.cycle();d.setBgmLabel(s?`BGM ♪${s}`:"BGM")},resetTable(){n.gesture=null,document.body.classList.remove("gesturing"),n.reset(n.seed+1),y(r,n)}});function p(){T(c,r,b,u,w),y(r,n)}window.addEventListener("resize",p),window.addEventListener("orientationchange",()=>setTimeout(p,80)),window.visualViewport?.addEventListener("resize",p),b.addEventListener("webglcontextlost",s=>{s.preventDefault(),window.__sr&&(window.__sr.paused=!0)}),b.addEventListener("webglcontextrestored",()=>location.reload()),document.addEventListener("visibilitychange",()=>{window.__sr&&(window.__sr.paused=document.hidden,document.hidden||(e.unlock(),a.refresh(),p()))}),p();let g=performance.now();function E(s){const v=Math.min(.12,Math.max(.001,(s-g)/1e3));g=s;try{n.update(v),y(r,n),d.setStatus(n.status),m()}catch(h){window.__sr.lastError=String(h&&h.stack||h),console.error(h)}window.__sr&&(window.__sr.frames=(window.__sr.frames||0)+1)}function _(s){window.__sr?.paused||E(s),requestAnimationFrame(_)}window.__sr={sandbox:n,scene:l,camera:r,renderer:c,render:m,ready:!0,paused:!1,step(s=1/60){g=performance.now()-s*1e3,E(performance.now())}},await i(1,"用意できました"),L.hidden=!1,requestAnimationFrame(_);const q=async()=>{e.init(),e.resume(),a.refresh();try{!document.fullscreenElement&&document.documentElement.requestFullscreen&&await document.documentElement.requestFullscreen()}catch{}A.classList.add("hidden"),d.showPlay(),p()};L.addEventListener("click",q),"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>{})}U().catch(t=>{f&&(f.textContent="読み込みに失敗しました"),console.error(t)});
