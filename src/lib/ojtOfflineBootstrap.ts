/**
 * Lightweight self-contained offline Bootstrap-compatible CSS helper + live srcDoc builder.
 * Runs 100% locally inside the sandboxed preview iframe with zero CDN or internet calls.
 */
export const OFFLINE_BOOTSTRAP_CSS = `
*,*::before,*::after{box-sizing:border-box}
body{margin:0;font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;font-size:15px;line-height:1.5;color:#1f2937;background:#f8fafc}
a{color:#0d6efd;text-decoration:none}
a:hover{text-decoration:underline}
img{max-width:100%;height:auto}
.container,.container-sm,.container-md,.container-lg,.container-xl,.container-xxl{width:100%;max-width:1120px;margin:0 auto;padding:0 16px}
.container-fluid{width:100%;padding:0 16px}
.row{display:flex;flex-wrap:wrap;margin:0 -8px}
.row > [class*="col"]{padding:0 8px}
.col{flex:1 0 0%;min-width:0}
.col-12{flex:0 0 100%;max-width:100%}
.col-8,.col-md-8{flex:0 0 66.666%;max-width:66.666%}
.col-6,.col-md-6,.col-sm-6{flex:0 0 50%;max-width:50%}
.col-4,.col-md-4,.col-lg-4{flex:0 0 33.333%;max-width:33.333%}
.col-3,.col-md-3,.col-lg-3{flex:0 0 25%;max-width:25%}
@media (max-width:640px){.col-md-8,.col-md-6,.col-md-4,.col-md-3,.col-lg-4,.col-lg-3{flex:0 0 100%;max-width:100%}}
.g-2{gap:8px;margin:0}.g-2>[class*="col"]{padding:0}
.g-3{gap:12px;margin:0}.g-3>[class*="col"]{padding:0}
.gap-1{gap:4px}.gap-2{gap:8px}.gap-3{gap:12px}.gap-4{gap:16px}
.d-flex{display:flex}.d-inline-flex{display:inline-flex}.d-grid{display:grid}.d-block{display:block}.d-none{display:none}
.flex-column{flex-direction:column}.flex-wrap{flex-wrap:wrap}
.justify-content-between{justify-content:space-between}.justify-content-center{justify-content:center}.justify-content-end{justify-content:flex-end}
.align-items-center{align-items:center}.align-items-start{align-items:flex-start}
.m-0{margin:0}.mb-0{margin-bottom:0}.mb-1{margin-bottom:4px}.mb-2{margin-bottom:8px}.mb-3{margin-bottom:12px}.mb-4{margin-bottom:18px}
.mt-1{margin-top:4px}.mt-2{margin-top:8px}.mt-3{margin-top:12px}.mt-4{margin-top:18px}.me-1{margin-right:4px}.me-2{margin-right:8px}.ms-auto{margin-left:auto}.mx-auto{margin-left:auto;margin-right:auto}
.p-0{padding:0}.p-2{padding:8px}.p-3{padding:14px}.p-4{padding:20px}.px-2{padding-left:8px;padding-right:8px}.px-3{padding-left:14px;padding-right:14px}.py-1{padding-top:4px;padding-bottom:4px}.py-2{padding-top:8px;padding-bottom:8px}.py-3{padding-top:14px;padding-bottom:14px}
.w-100{width:100%}.h-100{height:100%}
.text-center{text-align:center}.text-end{text-align:right}.text-start{text-align:left}
.text-muted{color:#6b7280}.text-white{color:#fff}.text-dark{color:#111827}.text-primary{color:#0d6efd}.text-success{color:#198754}.text-danger{color:#dc3545}.text-warning{color:#b45309}
.fw-bold{font-weight:700}.fw-semibold{font-weight:600}.small,small{font-size:0.84em}.fs-5{font-size:1.2rem}.fs-4{font-size:1.45rem}.h5,h5{font-size:1.1rem;margin:0 0 6px}
.bg-white{background:#fff}.bg-light{background:#f1f5f9}.bg-dark{background:#1f2937;color:#fff}.bg-primary{background:#0d6efd;color:#fff}.bg-success{background:#198754;color:#fff}.bg-danger{background:#dc3545;color:#fff}.bg-warning{background:#ffc107;color:#111827}.bg-info{background:#0dcaf0;color:#083344}
.border{border:1px solid #cbd5e1}.border-0{border:0}.border-top{border-top:1px solid #cbd5e1}.border-bottom{border-bottom:1px solid #cbd5e1}
.rounded{border-radius:6px}.rounded-pill{border-radius:999px}.rounded-0{border-radius:0}
.shadow-sm{box-shadow:0 1px 3px rgba(0,0,0,0.08)}.shadow{box-shadow:0 6px 18px rgba(0,0,0,0.12)}
.position-relative{position:relative}.position-absolute{position:absolute}.top-0{top:0}.start-100{left:100%}.translate-middle{transform:translate(-50%,-50%)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:7px 14px;font-size:14px;font-weight:600;border-radius:6px;border:1px solid transparent;cursor:pointer;background:#e2e8f0;color:#111827;transition:opacity .15s}
.btn:hover{opacity:.9}.btn:disabled{opacity:.55;cursor:not-allowed}
.btn-sm{padding:4px 10px;font-size:12px}
.btn-lg{padding:10px 20px;font-size:16px}
.btn-primary{background:#0d6efd;color:#fff}.btn-secondary{background:#64748b;color:#fff}.btn-success{background:#198754;color:#fff}.btn-danger{background:#dc3545;color:#fff}.btn-warning{background:#ffc107;color:#111827}.btn-dark{background:#1f2937;color:#fff}
.btn-outline-primary{background:#fff;border-color:#0d6efd;color:#0d6efd}
.btn-outline-secondary{background:#fff;border-color:#64748b;color:#334155}
.btn-outline-dark{background:#fff;border-color:#1f2937;color:#1f2937}
.btn-group,.btn-toolbar{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.btn-group{gap:0}.btn-group .btn{border-radius:0;border-right-width:0}.btn-group .btn:first-child{border-radius:6px 0 0 6px}.btn-group .btn:last-child{border-radius:0 6px 6px 0;border-right-width:1px}
.form-label{display:block;font-size:13px;font-weight:600;margin-bottom:5px;color:#334155}
.form-control,.form-select{display:block;width:100%;padding:8px 11px;font-size:14px;border:1px solid #cbd5e1;border-radius:6px;background:#fff;color:#111827;outline:none}
.form-control:focus,.form-select:focus{border-color:#0d6efd;box-shadow:0 0 0 3px rgba(13,110,253,0.16)}
.form-check{display:flex;align-items:center;gap:8px;margin-bottom:6px}
.input-group{display:flex;width:100%}
.input-group>.form-control,.input-group>.form-select{border-radius:0;width:auto;flex:1 1 auto;min-width:0}
.input-group>.btn{border-radius:0}
.input-group>:first-child{border-top-left-radius:6px;border-bottom-left-radius:6px}
.input-group>:last-child{border-top-right-radius:6px;border-bottom-right-radius:6px}
.input-group-text{display:flex;align-items:center;padding:8px 11px;background:#e2e8f0;border:1px solid #cbd5e1;font-size:13px;color:#334155;white-space:nowrap}
.card{display:flex;flex-direction:column;background:#fff;border:1px solid #cbd5e1;border-radius:8px;overflow:hidden}
.card-header{padding:10px 14px;background:#f1f5f9;border-bottom:1px solid #cbd5e1;font-weight:700}
.card-body{padding:14px;flex:1 1 auto}
.card-footer{padding:10px 14px;background:#f8fafc;border-top:1px solid #cbd5e1}
.card-title{margin:0 0 6px;font-size:1.05rem;font-weight:700}
.card-text{margin:0 0 10px;color:#475569;font-size:14px}
.alert{padding:11px 14px;border-radius:6px;border:1px solid transparent;margin-bottom:10px;font-size:14px}
.alert-primary{background:#dbeafe;border-color:#93c5fd;color:#1e3a8a}
.alert-success{background:#dcfce7;border-color:#86efac;color:#14532d}
.alert-warning{background:#fef9c3;border-color:#fde047;color:#713f12}
.alert-danger{background:#fee2e2;border-color:#fca5a5;color:#7f1d1d}
.alert-info{background:#e0f2fe;border-color:#7dd3fc;color:#0c4a6e}
.badge{display:inline-block;padding:2px 8px;font-size:11px;font-weight:700;border-radius:4px;line-height:1.4}
.pagination{display:flex;list-style:none;padding:0;margin:0;gap:4px}
.page-link{display:block;padding:6px 12px;border:1px solid #cbd5e1;background:#fff;color:#0d6efd;border-radius:4px;font-size:13px}
.page-item.active .page-link{background:#0d6efd;border-color:#0d6efd;color:#fff}
.page-item.disabled .page-link{color:#94a3b8;pointer-events:none;background:#f1f5f9}
.navbar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;padding:10px 16px;gap:10px}
.navbar-brand{font-weight:800;font-size:1.1rem;color:inherit;text-decoration:none}
.navbar-nav{display:flex;list-style:none;margin:0;padding:0;gap:14px;align-items:center;flex-wrap:wrap}
.nav-link{color:inherit;opacity:.82;font-weight:500;text-decoration:none;cursor:pointer}
.nav-link.active,.nav-link:hover{opacity:1;text-decoration:underline}
.nav-tabs{display:flex;list-style:none;padding:0;margin:0;border-bottom:1px solid #cbd5e1;gap:4px}
.nav-tabs .nav-link{display:block;padding:8px 14px;border:1px solid transparent;border-bottom:none;border-radius:6px 6px 0 0;background:transparent;color:#475569;text-decoration:none}
.nav-tabs .nav-link.active{background:#fff;border-color:#cbd5e1;color:#111827;font-weight:700;margin-bottom:-1px;border-bottom:1px solid #fff}
.breadcrumb{display:flex;list-style:none;padding:8px 12px;margin:0;background:#e2e8f0;border-radius:6px;font-size:13px;gap:6px}
.breadcrumb-item + .breadcrumb-item::before{content:"/";color:#64748b;margin-right:6px}
.breadcrumb-item.active{color:#475569;font-weight:600}
.progress{height:18px;background:#e2e8f0;border-radius:999px;overflow:hidden;width:100%}
.progress-bar{height:100%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:#fff;background:#0d6efd;transition:width .3s}
.spinner-border{display:inline-block;width:24px;height:24px;border:3px solid currentColor;border-right-color:transparent;border-radius:50%;animation:ojt-spin .75s linear infinite}
.spinner-border-sm{width:16px;height:16px;border-width:2px}
@keyframes ojt-spin{to{transform:rotate(360deg)}}
.table{width:100%;border-collapse:collapse;background:#fff;font-size:14px}
.table th,.table td{padding:9px 11px;border-bottom:1px solid #cbd5e1;text-align:left}
.table-striped tbody tr:nth-child(odd){background:#f8fafc}
.table-bordered th,.table-bordered td{border:1px solid #cbd5e1}
.table-hover tbody tr:hover{background:#eff6ff}
.table-dark th{background:#1f2937;color:#fff}
.accordion-item{border:1px solid #cbd5e1;background:#fff;border-radius:6px;margin-bottom:8px;overflow:hidden}
.accordion-button{width:100%;text-align:left;padding:11px 14px;background:#f8fafc;border:0;font-weight:700;font-size:14px;cursor:pointer;display:flex;justify-content:space-between;align-items:center}
.accordion-body{padding:12px 14px;border-top:1px solid #e2e8f0;font-size:14px;color:#334155}
.modal-backdrop-box{position:fixed;inset:0;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:16px;z-index:50}
.modal-dialog-box{background:#fff;border-radius:10px;max-width:440px;width:100%;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,.25)}
.modal-header-box{padding:12px 16px;border-bottom:1px solid #e2e8f0;display:flex;justify-content:space-between;align-items:center;font-weight:700}
.modal-body-box{padding:16px;font-size:14px}
.modal-footer-box{padding:10px 16px;border-top:1px solid #e2e8f0;display:flex;justify-content:flex-end;gap:8px}
.carousel-box{position:relative;overflow:hidden;border-radius:8px;border:1px solid #cbd5e1;background:#0f172a}
.carousel-slide{display:none;width:100%;min-height:170px;padding:32px 48px;color:#fff;text-align:center;flex-direction:column;justify-content:center;align-items:center}
.carousel-slide.active{display:flex}
.carousel-ctrl{position:absolute;top:50%;transform:translateY(-50%);background:rgba(15,23,42,.65);color:#fff;border:0;width:34px;height:34px;border-radius:50%;cursor:pointer;font-size:16px}
.carousel-prev{left:10px}.carousel-next{right:10px}
.dropdown{position:relative;display:inline-block}
.dropdown-menu{display:none;position:absolute;top:calc(100% + 4px);left:0;min-width:170px;background:#fff;border:1px solid #cbd5e1;border-radius:6px;box-shadow:0 8px 24px rgba(0,0,0,.12);padding:4px 0;z-index:20;list-style:none;margin:0}
.dropdown-menu.show{display:block}
.dropdown-item{display:block;width:100%;padding:7px 14px;text-align:left;background:none;border:0;font-size:13px;color:#1f2937;cursor:pointer}
.dropdown-item:hover{background:#eff6ff;color:#0d6efd}
`;

export function makeSvgDataUri(label: string, bg1: string, bg2: string, accent = '#ffffff'): string {
  const safe = label.replace(/[<>&"']/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${bg1}"/><stop offset="100%" stop-color="${bg2}"/></linearGradient></defs><rect width="400" height="220" fill="url(#g)"/><circle cx="320" cy="54" r="28" fill="${accent}" fill-opacity="0.22"/><path d="M0 175 L95 110 L175 155 L265 88 L400 170 L400 220 L0 220 Z" fill="${accent}" fill-opacity="0.16"/><text x="200" y="118" font-family="sans-serif" font-weight="700" font-size="22" fill="${accent}" text-anchor="middle">${safe}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export interface BuildSrcDocOptions {
  html: string;
  css: string;
  js: string;
  includeBootstrapHelper?: boolean;
  nonce?: number;
}

export function buildOjtSrcDoc({
  html,
  css,
  js,
  includeBootstrapHelper = false,
  nonce = 0,
}: BuildSrcDocOptions): string {
  const consoleBridge = `<script>(function(){
    var send=function(level,args){
      try{
        var text=Array.prototype.slice.call(args).map(function(a){
          if(typeof a==='string') return a;
          try{return JSON.stringify(a);}catch(e){return String(a);}
        }).join(' ');
        parent.postMessage({type:'OJT_CONSOLE',level:level,text:text,nonce:${nonce}},'*');
      }catch(e){}
    };
    ['log','info','warn','error','debug'].forEach(function(lvl){
      var orig=console[lvl];
      console[lvl]=function(){send(lvl,arguments);if(orig) orig.apply(console,arguments);};
    });
    window.addEventListener('error',function(ev){
      send('error',[ev.message+(ev.lineno?' (line '+ev.lineno+')':'')]);
    });
    document.addEventListener('submit',function(ev){
      var f=ev.target;
      if(f && f.tagName==='FORM'){
        var act=(f.getAttribute('action')||'').trim();
        if(!act || act==='#' || /^https?:/i.test(act)){
          ev.preventDefault();
          var data={};
          try{new FormData(f).forEach(function(v,k){data[k]=v;});}catch(e){}
          send('info',['Form submitted (offline demo):', JSON.stringify(data)]);
        }
      }
    });
  })();<\/script>`;

  const safeBody = html.trim();
  const hasFullDoc = /<!doctype|<html/i.test(safeBody);

  if (hasFullDoc) {
    // Inject CSS, helper, and JS into full HTML documents safely
    let doc = safeBody;
    const styleBlock = `${includeBootstrapHelper ? `<style>${OFFLINE_BOOTSTRAP_CSS}</style>` : ''}<style>${css}</style>${consoleBridge}`;
    if (/<\/head>/i.test(doc)) {
      doc = doc.replace(/<\/head>/i, `${styleBlock}</head>`);
    } else {
      doc = styleBlock + doc;
    }
    const scriptBlock = js.trim()
      ? `<script>try{${js}\n}catch(err){console.error(err.message);}<\/script>`
      : '';
    if (/<\/body>/i.test(doc)) {
      doc = doc.replace(/<\/body>/i, `${scriptBlock}</body>`);
    } else {
      doc += scriptBlock;
    }
    return doc;
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
${includeBootstrapHelper ? `<style>${OFFLINE_BOOTSTRAP_CSS}</style>` : '<style>*,*::before,*::after{box-sizing:border-box}body{margin:0;padding:16px;font-family:ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,sans-serif;line-height:1.5;color:#14241c;background:#ffffff;}</style>'}
<style>${css}</style>
${consoleBridge}
</head>
<body>
${safeBody}
${js.trim() ? `<script>try{${js}\n}catch(err){console.error(err.message);}<\/script>` : ''}
</body>
</html>`;
}
