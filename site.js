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

/* 浮水印：照片、影片中間各一個＋網站背景；有本人出現的不加 */
(function(){
  var SKIP=["DU3Hh-Ek7kK.jpg", "DU3Hh-Ek7kK.mp4", "DUXNJyQk9xQ.jpg", "DUXNJyQk9xQ.mp4", "DUu8327kz-o.jpg", "DUu8327kz-o.mp4", "DV3CQN4ky2Q.jpg", "DV3CQN4ky2Q.mp4", "DWLhM9ckxXc.jpg", "DWLhM9ckxXc.mp4", "DWh991PE9qL.jpg", "DWh991PE9qL.mp4", "DXMWjFQE06v.jpg", "DXMWjFQE06v.mp4", "DXQyJcWEV-y.jpg", "DXQyJcWEV-y.mp4", "DXlKXlUkxJg.jpg", "DXlKXlUkxJg.mp4", "DY1iYJCC7et.jpg", "DY1iYJCC7et.mp4", "DYOJnSfCqiH.jpg", "DYOJnSfCqiH.mp4", "DZOl9yATFS3.jpg", "DZOl9yATFS3.mp4", "DcJBAADTRXX.jpg", "DcJBAADTRXX.mp4", "DfWM5V0s8ky.jpg", "DfWM5V0s8ky.mp4", "a114.jpg", "a114.mp4", "a118.jpg", "a118.mp4", "a121.jpg", "a121.mp4", "a122.jpg", "a122.mp4", "a123.jpg", "a123.mp4", "a124.jpg", "a124.mp4", "a32.jpg", "a32.mp4", "a33.jpg", "a33.mp4", "a42.jpg", "a42.mp4", "a43.jpg", "a43.mp4", "a44.jpg", "a44.mp4", "a46.jpg", "a46.mp4", "a64.jpg", "a64.mp4", "a68.jpg", "a68.mp4", "a75.jpg", "a75.mp4", "about-ey.jpg", "about-ey.mp4", "about-office.jpg", "about-office.mp4", "awards-2023.jpg", "awards-2023.mp4", "awards-2024.jpg", "awards-2024.mp4", "awards-2025.jpg", "awards-2025.mp4", "banner.jpg", "banner.mp4", "beautify.jpg", "beautify.mp4", "broker-certificate.jpg", "broker-certificate.mp4", "case-博愛香榭.jpg", "case-博愛香榭.mp4", "case-森之丘.jpg", "case-森之丘.mp4", "case-樹禾苑.jpg", "case-樹禾苑.mp4", "case-欣橋之心.jpg", "case-欣橋之心.mp4", "case-浤圃巨星.jpg", "case-浤圃巨星.mp4", "case-璟立方.jpg", "case-璟立方.mp4", "case-聯合企業大樓.jpg", "case-聯合企業大樓.mp4", "case-荷雅墅.jpg", "case-荷雅墅.mp4", "case-軒尼詩.jpg", "case-軒尼詩.mp4", "ceremony-2024-q2.jpg", "ceremony-2024-q2.mp4", "ceremony-2025-q4.jpg", "ceremony-2025-q4.mp4", "charity.jpg", "charity.mp4", "clean-1.jpg", "clean-1.mp4", "clean-2.jpg", "clean-2.mp4", "clean.jpg", "clean.mp4", "cover-longyangting.jpg", "cover-longyangting.mp4", "cutout.jpg", "cutout.mp4", "cutout.webp", "dm-1.jpg", "dm-1.mp4", "dm-3.jpg", "dm-3.mp4", "elevator-1.jpg", "elevator-1.mp4", "f4.jpg", "f4.mp4", "f47.jpg", "f47.mp4", "f57.jpg", "f57.mp4", "f76.jpg", "f76.mp4", "facade-1.jpg", "facade-1.mp4", "facade-2.jpg", "facade-2.mp4", "facade-3.jpg", "facade-3.mp4", "flyer.jpg", "flyer.mp4", "gold.jpg", "gold.mp4", "gold19.jpg", "gold19.mp4", "hero-stage.jpg", "hero-stage.mp4", "hero-store.jpg", "hero-store.mp4", "ks-logo.jpg", "ks-logo.mp4", "ks-logo.webp", "line-qr.jpg", "line-qr.mp4", "logo-591.jpg", "logo-591.mp4", "logo-591.png", "logo-rakuya.jpg", "logo-rakuya.mp4", "logo-rakuya.png", "logo.jpg", "logo.mp4", "logo.webp", "meeting-1.jpg", "meeting-1.mp4", "news-chinatimes-20220902.jpg", "news-chinatimes-20220902.mp4", "news-cnews-20250725.jpg", "news-cnews-20250725.mp4", "onsite-1.jpg", "onsite-1.mp4", "onsite-3.jpg", "onsite-3.mp4", "onsite-ad.jpg", "onsite-ad.mp4", "peek-girl.jpg", "peek-girl.mp4", "peek-girl.webp", "poster.jpg", "poster.mp4", "reels-wall-1.jpg", "reels-wall-1.mp4", "reels-wall-2.jpg", "reels-wall-2.mp4", "reels-wall-3.jpg", "reels-wall-3.mp4", "reels-wall-4.jpg", "reels-wall-4.mp4", "repair-1.jpg", "repair-1.mp4", "repair-3.jpg", "repair-3.mp4", "sash.jpg", "sash.mp4", "shanghai2025.jpg", "shanghai2025.mp4", "short-video.jpg", "short-video.mp4", "sinyi-top-store.jpg", "sinyi-top-store.mp4", "tax-1.jpg", "tax-1.mp4", "tax-2.jpg", "tax-2.mp4", "tax-3.jpg", "tax-3.mp4", "tax-4.jpg", "tax-4.mp4", "tax-5.jpg", "tax-5.mp4", "tax-6.jpg", "tax-6.mp4", "tax-7.jpg", "tax-7.mp4", "tax-8.jpg", "tax-8.mp4", "tax-9.jpg", "tax-9.mp4", "tokyo2025.jpg", "tokyo2025.mp4", "worship-2.jpg", "worship-2.mp4", "y2022.jpg", "y2022.mp4", "y2023.jpg", "y2023.mp4", "y2024.jpg", "y2024.mp4", "y2025.jpg", "y2025.mp4","DWmKmEDE3BP.jpg","Db7KKKAFJa2.jpg","DbE9-jzhSdB.jpg","DbcPcD5z4L_.jpg","DbyLaupFTnu.jpg","DcN78mqzCDb.jpg","DeQv5ClThcI.jpg","DeRhCLtTseT.jpg"];
  var sc=document.querySelector('script[src$="site.js"]');var base=sc?sc.getAttribute('src').replace(/site\.js.*$/,''):'';
  var u=base+'images/wm.webp';
  var st=document.createElement('style');
  st.textContent='.wm-on{position:relative}.wm-mark{position:absolute;pointer-events:none;background:url('+u+') center/contain no-repeat;opacity:.25;z-index:2}'+
  'body::before{content:"";position:fixed;left:50%;top:50%;width:min(60vw,520px);height:min(60vw,520px);transform:translate(-50%,-50%);background:url('+u+') center/contain no-repeat;opacity:.05;pointer-events:none;z-index:-1}';
  document.head.appendChild(st);
  var items=[];
  function fname(m){var s=m.getAttribute('src')||m.getAttribute('poster')||'';return s.split('?')[0].split('/').pop();}
  function place(o){var m=o.el,p=o.p,mk=o.mk;var vis=m.offsetWidth&&getComputedStyle(m).visibility!=='hidden'&&getComputedStyle(m).opacity!=='0';
    if(!vis){mk.style.display='none';return;}
    var w=m.offsetWidth,h=m.offsetHeight,sz=Math.min(w/3,h*0.9);
    var r=m.getBoundingClientRect(),pr=p.getBoundingClientRect();
    mk.style.display='block';mk.style.width=sz+'px';mk.style.height=sz+'px';
    mk.style.left=(r.left-pr.left-p.clientLeft+(w-sz)/2)+'px';mk.style.top=(r.top-pr.top-p.clientTop+(h-sz)/2)+'px';}
  function add(m){if(m.dataset.wm)return;m.dataset.wm=1;
    if(m.closest('header,footer,.foot,.top,nav,.hero,.slider,.slides'))return;
    if(SKIP.indexOf(fname(m))>=0)return;
    if(m.tagName==='IMG'&&m.complete&&(m.offsetWidth<120||m.offsetHeight<90))return;
    var p=m.parentElement;if(p.querySelector(':scope>.wm-mark'))return;
    if(getComputedStyle(p).position==='static')p.classList.add('wm-on');
    var mk=document.createElement('div');mk.className='wm-mark';p.appendChild(mk);var o={el:m,p:p,mk:mk};items.push(o);place(o);
    m.addEventListener('load',function(){place(o)});m.addEventListener('loadedmetadata',function(){place(o)});}
  function scan(){document.querySelectorAll('img,video').forEach(add);items.forEach(place);}
  if(document.readyState!=='loading')scan();else document.addEventListener('DOMContentLoaded',scan);
  window.addEventListener('load',scan);window.addEventListener('resize',function(){items.forEach(place)});
  if(window.ResizeObserver){new ResizeObserver(function(){items.forEach(place)}).observe(document.body);}
})();

/* 追蹤碼（再行銷／流量分析）：填入 ID 就會啟用，空白則不載入 */
(function(){
  var T={GA4:'',ADS:'',PIXEL:'997769841028100',CLARITY:'znripv8bd1',LINETAG:''};
  if(location.hostname==='localhost')return;
  function js(src){var s=document.createElement('script');s.async=1;s.src=src;document.head.appendChild(s);return s;}
  if(T.GA4||T.ADS){js('https://www.googletagmanager.com/gtag/js?id='+(T.GA4||T.ADS));window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());if(T.GA4)gtag('config',T.GA4);if(T.ADS)gtag('config',T.ADS);}
  if(T.PIXEL){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init',T.PIXEL);fbq('track','PageView');}
  if(T.CLARITY){(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",T.CLARITY);}
  /* 點電話、加LINE 記錄為轉換 */
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';var k=h.indexOf('tel:')===0?'call':(h.indexOf('line.me')>=0?'line':'');if(!k)return;
    if(window.gtag)gtag('event',k==='call'?'click_call':'click_line');if(window.fbq)fbq('track','Contact',{method:k});},true);
})();
