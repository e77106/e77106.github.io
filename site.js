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
  window.__wmAdd=function(m){delete m.dataset.wm;add(m);items.forEach(place);};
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


/* 防爬與防下載：偵測自動化工具即顯示法律警告；擋存檔／原始碼快捷鍵；複製附出處 */
(function(){
  var ua=navigator.userAgent||'';
  var good=/Googlebot|bingbot|Google-InspectionTool|Storebot-Google|AdsBot|Mediapartners|facebookexternalhit|Line\/|LINE|Twitterbot|Slackbot|WhatsApp|TelegramBot|Applebot\/|Claude\/|Electron|Instagram|FBAN|FBAV|Line\//i.test(ua);
  var bad=!good&&(navigator.webdriver===true||/HeadlessChrome|PhantomJS|Puppeteer|Playwright|Selenium|python|curl|wget|scrapy|httpclient|axios|node-fetch|Go-http|Java\/|libwww|GPTBot|ClaudeBot|CCBot|Bytespider|anthropic-ai|cohere|Diffbot|crawler|spider|scraper/i.test(ua));
  var L='<h2>1. 未經授權侵入或大量爬取</h2><ul><li><b>無故取得電磁紀錄罪（《刑法》第 359 條）</b>：若繞過對方的帳號密碼、驗證碼，或違反網站服務條款大量自動化下載資料庫，可能構成「無故取得他人電腦電磁紀錄」，處 5 年以下有期徒刑、拘役或科或併科 60 萬元以下罰金。</li><li><b>妨害電腦使用罪（《刑法》第 360 條）</b>：若 AI 爬蟲請求頻率過高，導致對方伺服器癱瘓或運作受阻，處 3 年以下有期徒刑、拘役或科或併科 30 萬元以下罰金。</li></ul><h2>2. 內容違法：抓到受保護的機密或著作</h2><ul><li><b>侵害營業秘密（《營業秘密法》第 13-1 條）</b>：若抓取的是對方的客戶名單、底價、未公開研發資料等具有經濟價值且有保密措施的資訊，可處 5 年以下有期徒刑或拘役，得併科 100 萬元以上 1,000 萬元以下罰金。若意圖在境外使用，刑責加重至 1 年以上 10 年以下有期徒刑。</li><li><b>侵害著作權（《著作權法》第 91 條）</b>：若整批搬運對方網站上具有原創性的文章、圖片，或經特殊編排的資料庫（編輯著作），擅自重製可處 3 年以下有期徒刑、拘役，或科或併科 75 萬元以下罰金。</li><li><b>違反個資法（《個人資料保護法》第 19、41、47 條）</b>：若抓取資料中包含自然人姓名、電話、Email 等個人資料並用於行銷或轉賣，非公務機關違法蒐集可處 5 萬元以上 50 萬元以下罰鍰；若有營利或損害他人利益意圖，可處 5 年以下有期徒刑，得併科 100 萬元以下罰金。</li></ul><h2>3. 商業競爭與民事賠償</h2><ul><li><b>違反《公平交易法》（第 25 條）</b>：若直接榨取競爭對手的網站資料作為自家商業服務（例如台灣著名的 Lawsnote 爬取法源資訊資料庫案），主管機關可處 5 萬元以上 2,500 萬元以下罰鍰，並可能面臨民事上數千萬至上億元的損害賠償。</li></ul>';
  function warn(){
    var w=document.createElement('div');w.id='scrape-warn';
    w.setAttribute('style','position:fixed;inset:0;z-index:2147483647;background:#fff;color:#111;overflow:auto;padding:32px 20px;font:16px/1.8 "Noto Sans TC",sans-serif');
    w.innerHTML='<div style="max-width:860px;margin:auto"><h1 style="color:#b00020;font-size:28px;margin:0 0 12px">⚠ 未經授權侵入或大量爬取</h1><p>系統偵測到您正以自動化程式或 AI 工具存取本網站。本網站內容著作權屬高雄房仲蕭千萬所有，<b>禁止以 AI、爬蟲或任何自動化方式擷取、下載、重製或用於 AI 訓練</b>。本網站設有訪問流量紀錄，違者可能涉及下列法律責任：</p>'+L+'<p style="margin-top:20px">網站使用條款：<a href="https://e77106.github.io/terms.html">e77106.github.io/terms.html</a></p></div>';
    document.documentElement.appendChild(w);
    var m=document.querySelector('main')||document.body;if(m)Array.prototype.forEach.call(document.body.children,function(c){if(c.id!=='scrape-warn')c.style.display='none'});
  }
  if(bad){if(document.body)warn();else document.addEventListener('DOMContentLoaded',warn);}
  document.addEventListener('keydown',function(e){var k=(e.key||'').toLowerCase();
    if((e.ctrlKey||e.metaKey)&&(k==='s'||k==='u'||(e.shiftKey&&(k==='i'||k==='j'||k==='c'))) || k==='f12'){e.preventDefault();}
  },true);
  document.addEventListener('copy',function(e){var t=String(window.getSelection()||'');if(t.length<40||!e.clipboardData)return;
    e.clipboardData.setData('text/plain',t+'\n\n——內容出自高雄房仲蕭千萬 '+location.href+'，著作權所有，未經同意禁止轉載。');e.preventDefault();});
})();

/* 防複製（一般訪客）：圖片禁止右鍵／拖曳，文字禁止複製剪下（輸入框除外） */
(function () {
  function ok(e) { var t = e.target; return t && t.closest && t.closest('input,textarea,select,address,[data-copy]'); }
  document.addEventListener('contextmenu', function (e) { if (e.target && e.target.tagName === 'IMG') e.preventDefault(); });
  document.addEventListener('dragstart', function (e) { if (e.target && e.target.tagName === 'IMG') e.preventDefault(); });
  document.addEventListener('copy', function (e) { if (!ok(e)) e.preventDefault(); });
  document.addEventListener('cut', function (e) { if (!ok(e)) e.preventDefault(); });
})();

/* 點擊看大圖（同一組可左右切換） */
(function(){
  var SEL='.sf img,.pimg img,.honors img,.ab-c figure img,.gc img';
  var box,img,cap,list=[],i=0;
  function isImgHref(a){return a&&/\.(jpe?g|png|webp|gif)(\?|$)/i.test(a.getAttribute('href')||'');}
  function build(){
    box=document.createElement('div');box.className='lbx';box.hidden=true;
    box.innerHTML='<div class="lb-f"><img alt=""></div><div class="lb-c"></div><button class="lb-x" aria-label="關閉">×</button><button class="lb-p" aria-label="上一張">‹</button><button class="lb-n" aria-label="下一張">›</button>';
    document.body.appendChild(box);img=box.querySelector('img');cap=box.querySelector('.lb-c');
    box.addEventListener('click',function(e){
      if(e.target.classList.contains('lb-p'))go(-1);else if(e.target.classList.contains('lb-n'))go(1);
      else if(e.target===box||e.target.classList.contains('lb-x'))close();});
    document.addEventListener('keydown',function(e){if(box.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1);});
    var sx=null;box.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});
    box.addEventListener('touchend',function(e){if(sx===null)return;var d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)go(d<0?1:-1);sx=null});
  }
  function show(){var el=list[i],a=el.closest('a');
    img.src=(isImgHref(a)?a.href:(el.currentSrc||el.src));img.alt=el.alt||'';
    var fc=el.closest('figure');var t=fc&&fc.querySelector('figcaption,h3');cap.textContent=t?t.textContent.replace(/^\s*▶\s*/,''):(el.alt||'');
    var m=list.length>1;box.querySelector('.lb-p').style.display=m?'':'none';box.querySelector('.lb-n').style.display=m?'':'none';
    delete img.dataset.wm;var old=box.querySelector('.lb-f .wm-mark');if(old)old.remove();
    img.onload=function(){if(window.__wmAdd)window.__wmAdd(img)};}
  function go(d){i=(i+d+list.length)%list.length;show();}
  function close(){box.hidden=true;document.documentElement.style.overflow='';}
  document.addEventListener('click',function(e){
    var el=e.target.closest&&e.target.closest('img');if(!el||!el.matches(SEL))return;
    var a=el.closest('a');if(a&&!isImgHref(a))return;
    e.preventDefault();if(!box)build();
    var g=el.closest('.sfg,.pgrid,.honors,.ab-c')||document.body;
    list=[].filter.call(g.querySelectorAll(SEL),function(x){var aa=x.closest('a');return !aa||isImgHref(aa)});
    i=Math.max(0,list.indexOf(el));show();box.hidden=false;document.documentElement.style.overflow='hidden';
  });
})();

/* 瀑布流：保留由左到右順序，依原始比例排列 */
(function(){
  var SEL='.sfg:not(.c1),.pgrid,.tgrid,.sgrid4';
  function lay(){document.querySelectorAll(SEL).forEach(function(g){
    if(g.closest('.honors'))return;g.classList.add('msn');
    var cg=parseFloat(getComputedStyle(g).columnGap)||14;
    [].forEach.call(g.children,function(c){c.style.marginBottom=cg+'px';c.style.gridRowEnd='span '+Math.ceil(c.getBoundingClientRect().height+cg);});
  });}
  var t;function soon(){clearTimeout(t);t=setTimeout(lay,60);}
  if(document.readyState!=='loading')lay();else document.addEventListener('DOMContentLoaded',lay);
  window.addEventListener('load',lay);window.addEventListener('resize',soon);
  document.addEventListener('load',function(e){if(e.target.tagName==='IMG'||e.target.tagName==='VIDEO')soon();},true);
  document.addEventListener('loadedmetadata',soon,true);
})();
