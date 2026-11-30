/* 全站追蹤：GA4 + LINE／電話點擊事件
 * 啟用方式：把下面的 GA_ID 換成 GA4 評估 ID（G- 開頭），存檔推上 GitHub 即生效。
 * 事件：line_click、phone_call_click（參數 cta_position 標示是哪個按鈕）、tax_calc（稅金試算）
 */
(function () {
  var GA_ID = 'G-HR09SKFJJB';
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  if (GA_ID) {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var h = a.getAttribute('href') || '';
    var name = h.indexOf('tel:') === 0 ? 'phone_call_click' : (h.indexOf('line.me') > -1 ? 'line_click' : '');
    if (!name) return;
    window.gtag('event', name, {
      cta_position: a.getAttribute('data-cta') || 'other',
      page_path: location.pathname,
      transport_type: 'beacon'
    });
  }, true);
})();

/* 保護照片與影片：封鎖右鍵、拖曳、長按另存、影片下載鈕 */
(function(){
  var M='img,video,picture,svg,canvas,.g,.sf,.pcard,.ncard2';
  function hit(t){return t&&t.closest&&t.closest(M);}
  document.addEventListener('contextmenu',function(e){if(hit(e.target))e.preventDefault();},true);
  document.addEventListener('dragstart',function(e){if(hit(e.target))e.preventDefault();},true);
  function lock(v){v.setAttribute('controlsList','nodownload noremoteplayback');v.disablePictureInPicture=true;v.setAttribute('disablepictureinpicture','');}
  function run(){document.querySelectorAll('video').forEach(lock);}
  if(document.readyState!=='loading')run();else document.addEventListener('DOMContentLoaded',run);
  var s=document.createElement('style');
  s.textContent='img,video{-webkit-user-drag:none;user-drag:none;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}';
  document.head.appendChild(s);
})();

/* 浮水印：照片、影片中間＋網站背景 */
(function(){
  var css='.wm-on{position:relative}.wm-mark{position:absolute;pointer-events:none;background:url(images/wm.webp) center/contain no-repeat;opacity:.22;z-index:2}'+
  'body::after{content:"";position:fixed;left:50%;top:50%;width:min(60vw,520px);height:min(60vw,520px);transform:translate(-50%,-50%);background:url(images/wm.webp) center/contain no-repeat;opacity:.05;pointer-events:none;z-index:9}';
  var base=(document.querySelector('script[src$="site.js"]')||{}).getAttribute? document.querySelector('script[src$="site.js"]').getAttribute('src').replace(/site\.js.*$/,''):'';
  css=css.replace(/images\/wm\.webp/g,base+'images/wm.webp');
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var items=[];
  function place(o){var m=o.el,p=o.p,mk=o.mk;if(!m.offsetWidth){mk.style.display='none';return;}
    var w=m.offsetWidth,h=m.offsetHeight,sz=Math.min(w,h)*0.45;
    var r=m.getBoundingClientRect(),pr=p.getBoundingClientRect();
    mk.style.display='block';mk.style.width=sz+'px';mk.style.height=sz+'px';
    mk.style.left=(r.left-pr.left+p.scrollLeft+(w-sz)/2-p.clientLeft)+'px';mk.style.top=(r.top-pr.top+p.scrollTop+(h-sz)/2-p.clientTop)+'px';}
  function add(m){if(m.dataset.wm||m.closest('header,footer,.foot,.top,nav'))return;var w=m.naturalWidth||m.videoWidth||m.offsetWidth;if(m.tagName==='IMG'&&(m.offsetWidth<120||m.offsetHeight<90))return;
    m.dataset.wm=1;var p=m.parentElement;if(getComputedStyle(p).position==='static')p.classList.add('wm-on');
    var mk=document.createElement('div');mk.className='wm-mark';p.appendChild(mk);var o={el:m,p:p,mk:mk};items.push(o);place(o);
    m.addEventListener('load',function(){place(o)});m.addEventListener('loadedmetadata',function(){place(o)});}
  function scan(){document.querySelectorAll('main img,main video,section img,section video,.wrap img,.wrap video').forEach(add);items.forEach(place);}
  if(document.readyState!=='loading')scan();else document.addEventListener('DOMContentLoaded',scan);
  window.addEventListener('load',scan);window.addEventListener('resize',function(){items.forEach(place)});
  if(window.ResizeObserver){var ro=new ResizeObserver(function(){items.forEach(place)});ro.observe(document.body);}
})();
