import 'piccolore';
import { p as decodeKey } from './chunks/astro/server_QXGJpzTU.mjs';
import 'clsx';
import { N as NOOP_MIDDLEWARE_FN } from './chunks/astro-designed-error-pages_Cgl7qgDD.mjs';
import 'es-module-lexer';

function sanitizeParams(params) {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => {
      if (typeof value === "string") {
        return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
      }
      return [key, value];
    })
  );
}
function getParameter(part, params) {
  if (part.spread) {
    return params[part.content.slice(3)] || "";
  }
  if (part.dynamic) {
    if (!params[part.content]) {
      throw new TypeError(`Missing parameter: ${part.content}`);
    }
    return params[part.content];
  }
  return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
  const segmentPath = segment.map((part) => getParameter(part, params)).join("");
  return segmentPath ? "/" + segmentPath : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
  return (params) => {
    const sanitizedParams = sanitizeParams(params);
    let trailing = "";
    if (addTrailingSlash === "always" && segments.length) {
      trailing = "/";
    }
    const path = segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing;
    return path || "/";
  };
}

function deserializeRouteData(rawRouteData) {
  return {
    route: rawRouteData.route,
    type: rawRouteData.type,
    pattern: new RegExp(rawRouteData.pattern),
    params: rawRouteData.params,
    component: rawRouteData.component,
    generate: getRouteGenerator(rawRouteData.segments, rawRouteData._meta.trailingSlash),
    pathname: rawRouteData.pathname || void 0,
    segments: rawRouteData.segments,
    prerender: rawRouteData.prerender,
    redirect: rawRouteData.redirect,
    redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
    fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
      return deserializeRouteData(fallback);
    }),
    isIndex: rawRouteData.isIndex,
    origin: rawRouteData.origin
  };
}

function deserializeManifest(serializedManifest) {
  const routes = [];
  for (const serializedRoute of serializedManifest.routes) {
    routes.push({
      ...serializedRoute,
      routeData: deserializeRouteData(serializedRoute.routeData)
    });
    const route = serializedRoute;
    route.routeData = deserializeRouteData(serializedRoute.routeData);
  }
  const assets = new Set(serializedManifest.assets);
  const componentMetadata = new Map(serializedManifest.componentMetadata);
  const inlinedScripts = new Map(serializedManifest.inlinedScripts);
  const clientDirectives = new Map(serializedManifest.clientDirectives);
  const serverIslandNameMap = new Map(serializedManifest.serverIslandNameMap);
  const key = decodeKey(serializedManifest.key);
  return {
    // in case user middleware exists, this no-op middleware will be reassigned (see plugin-ssr.ts)
    middleware() {
      return { onRequest: NOOP_MIDDLEWARE_FN };
    },
    ...serializedManifest,
    assets,
    componentMetadata,
    inlinedScripts,
    clientDirectives,
    routes,
    serverIslandNameMap,
    key
  };
}

const manifest = deserializeManifest({"hrefRoot":"file:///E:/@ffontana/kompa-front/","cacheDir":"file:///E:/@ffontana/kompa-front/node_modules/.astro/","outDir":"file:///E:/@ffontana/kompa-front/dist/","srcDir":"file:///E:/@ffontana/kompa-front/src/","publicDir":"file:///E:/@ffontana/kompa-front/public/","buildClientDir":"file:///E:/@ffontana/kompa-front/dist/client/","buildServerDir":"file:///E:/@ffontana/kompa-front/dist/server/","adapterName":"@astrojs/vercel","routes":[{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"page","component":"_server-islands.astro","params":["name"],"segments":[[{"content":"_server-islands","dynamic":false,"spread":false}],[{"content":"name","dynamic":true,"spread":false}]],"pattern":"^\\/_server-islands\\/([^/]+?)\\/?$","prerender":false,"isIndex":false,"fallbackRoutes":[],"route":"/_server-islands/[name]","origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"endpoint","isIndex":false,"route":"/_image","pattern":"^\\/_image\\/?$","segments":[[{"content":"_image","dynamic":false,"spread":false}]],"params":[],"component":"node_modules/astro/dist/assets/endpoint/generic.js","pathname":"/_image","prerender":false,"fallbackRoutes":[],"origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/login.B-T_i3Kp.css"}],"routeData":{"route":"/auth/login","isIndex":false,"type":"page","pattern":"^\\/auth\\/login\\/?$","segments":[[{"content":"auth","dynamic":false,"spread":false}],[{"content":"login","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/auth/login.astro","pathname":"/auth/login","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"external","src":"/_astro/login.B-T_i3Kp.css"}],"routeData":{"route":"/auth/register","isIndex":false,"type":"page","pattern":"^\\/auth\\/register\\/?$","segments":[[{"content":"auth","dynamic":false,"spread":false}],[{"content":"register","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/auth/register.astro","pathname":"/auth/register","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"","links":[],"scripts":[],"styles":[{"type":"inline","content":"#background[data-astro-cid-mmc7otgs]{position:fixed;top:0;left:0;width:100%;height:100%;z-index:-1;filter:blur(100px)}#container[data-astro-cid-mmc7otgs]{font-family:Inter,Roboto,Helvetica Neue,Arial Nova,Nimbus Sans,Arial,sans-serif;height:100%}main[data-astro-cid-mmc7otgs]{height:100%;display:flex;justify-content:center}#hero[data-astro-cid-mmc7otgs]{display:flex;align-items:start;flex-direction:column;justify-content:center;padding:16px}h1[data-astro-cid-mmc7otgs]{font-size:22px;margin-top:.25em}#links[data-astro-cid-mmc7otgs]{display:flex;gap:16px}#links[data-astro-cid-mmc7otgs] a[data-astro-cid-mmc7otgs]{display:flex;align-items:center;padding:10px 12px;color:#111827;text-decoration:none;transition:color .2s}#links[data-astro-cid-mmc7otgs] a[data-astro-cid-mmc7otgs]:hover{color:#4e5056}#links[data-astro-cid-mmc7otgs] a[data-astro-cid-mmc7otgs] svg[data-astro-cid-mmc7otgs]{height:1em;margin-left:8px}#links[data-astro-cid-mmc7otgs] a[data-astro-cid-mmc7otgs].button{color:#fff;background:linear-gradient(83.21deg,#3245ff,#bc52ee);box-shadow:inset 0 0 0 1px #ffffff1f,inset 0 -2px #0000003d;border-radius:10px}#links[data-astro-cid-mmc7otgs] a[data-astro-cid-mmc7otgs].button:hover{color:#e6e6e6;box-shadow:none}pre[data-astro-cid-mmc7otgs]{font-family:ui-monospace,Cascadia Code,Source Code Pro,Menlo,Consolas,DejaVu Sans Mono,monospace;font-weight:400;background:linear-gradient(14deg,#d83333,#f041ff);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;margin:0}h2[data-astro-cid-mmc7otgs]{margin:0 0 1em;font-weight:400;color:#111827;font-size:20px}p[data-astro-cid-mmc7otgs]{color:#4b5563;font-size:16px;line-height:24px;letter-spacing:-.006em;margin:0}code[data-astro-cid-mmc7otgs]{display:inline-block;background:linear-gradient(66.77deg,#f3cddd,#f5cee7) padding-box,linear-gradient(155deg,#d83333,#f041ff 18%,#f5cee7 45%) border-box;border-radius:8px;border:1px solid transparent;padding:6px 8px}.box[data-astro-cid-mmc7otgs]{padding:16px;background:#fff;border-radius:16px;border:1px solid white}#news[data-astro-cid-mmc7otgs]{position:absolute;bottom:16px;right:16px;max-width:300px;text-decoration:none;transition:background .2s;backdrop-filter:blur(50px)}#news[data-astro-cid-mmc7otgs]:hover{background:#ffffff8c}@media screen and (max-height:368px){#news[data-astro-cid-mmc7otgs]{display:none}}@media screen and (max-width:768px){#container[data-astro-cid-mmc7otgs]{display:flex;flex-direction:column}#hero[data-astro-cid-mmc7otgs]{display:block;padding-top:10%}#links[data-astro-cid-mmc7otgs]{flex-wrap:wrap}#links[data-astro-cid-mmc7otgs] a[data-astro-cid-mmc7otgs].button{padding:14px 18px}#news[data-astro-cid-mmc7otgs]{right:16px;left:16px;bottom:2.5rem;max-width:100%}h1[data-astro-cid-mmc7otgs]{line-height:1.5}}\n"},{"type":"external","src":"/_astro/login.B-T_i3Kp.css"}],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}}],"base":"/","trailingSlash":"ignore","compressHTML":true,"componentMetadata":[["E:/@ffontana/kompa-front/src/pages/auth/login.astro",{"propagation":"none","containsHead":true}],["E:/@ffontana/kompa-front/src/pages/auth/register.astro",{"propagation":"none","containsHead":true}],["E:/@ffontana/kompa-front/src/pages/index.astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(n,t)=>{let i=async()=>{await(await n())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var n=(a,t)=>{let i=async()=>{await(await a())()};if(t.value){let e=matchMedia(t.value);e.matches?i():e.addEventListener(\"change\",i,{once:!0})}};(self.Astro||(self.Astro={})).media=n;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var a=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let l of e)if(l.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=a;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000noop-middleware":"_noop-middleware.mjs","\u0000virtual:astro:actions/noop-entrypoint":"noop-entrypoint.mjs","\u0000@astro-page:src/pages/auth/login@_@astro":"pages/auth/login.astro.mjs","\u0000@astro-page:src/pages/auth/register@_@astro":"pages/auth/register.astro.mjs","\u0000@astro-page:src/pages/index@_@astro":"pages/index.astro.mjs","\u0000@astrojs-ssr-virtual-entry":"entry.mjs","\u0000@astro-renderers":"renderers.mjs","\u0000@astro-page:node_modules/astro/dist/assets/endpoint/generic@_@js":"pages/_image.astro.mjs","\u0000@astrojs-ssr-adapter":"_@astrojs-ssr-adapter.mjs","\u0000@astrojs-manifest":"manifest_CqASClhy.mjs","E:/@ffontana/kompa-front/node_modules/astro/dist/assets/services/sharp.js":"chunks/sharp_CpuZxOwz.mjs","E:/@ffontana/kompa-front/src/pages/auth/login.astro?astro&type=script&index=0&lang.ts":"_astro/login.astro_astro_type_script_index_0_lang.BwN2alNk.js","E:/@ffontana/kompa-front/src/pages/auth/register.astro?astro&type=script&index=0&lang.ts":"_astro/register.astro_astro_type_script_index_0_lang.yCT1DE90.js","astro:scripts/before-hydration.js":""},"inlinedScripts":[["E:/@ffontana/kompa-front/src/pages/auth/login.astro?astro&type=script&index=0&lang.ts","const e=\"http://localhost:3000/api\",c={AUTH:{LOGIN:`${e}/auth/login`,REGISTER:`${e}/auth/register`,LOGOUT:`${e}/auth/logout`,REFRESH:`${e}/auth/refresh`,FORGOT_PASSWORD:`${e}/auth/forgot-password`,RESET_PASSWORD:`${e}/auth/reset-password`,VERIFY_EMAIL:`${e}/auth/verify-email`,VERIFY_PHONE:`${e}/auth/verify-phone`},USERS:{ME:`${e}/users/me`,PROFILE:`${e}/users/profile`,ADDRESSES:`${e}/users/addresses`,PAYMENT_METHODS:`${e}/users/payment-methods`},PRODUCTS:{LIST:`${e}/products`,DETAIL:t=>`${e}/products/${t}`,CREATE:`${e}/products`,UPDATE:t=>`${e}/products/${t}`,DELETE:t=>`${e}/products/${t}`,QUESTIONS:t=>`${e}/products/${t}/questions`},CATEGORIES:{LIST:`${e}/categories`,DETAIL:t=>`${e}/categories/${t}`},CART:{GET:`${e}/cart`,ADD:`${e}/cart/items`,UPDATE:t=>`${e}/cart/items/${t}`,REMOVE:t=>`${e}/cart/items/${t}`,CLEAR:`${e}/cart`},ORDERS:{LIST:`${e}/orders`,DETAIL:t=>`${e}/orders/${t}`,CREATE:`${e}/orders`,CANCEL:t=>`${e}/orders/${t}/cancel`},SELLER:{DASHBOARD:`${e}/seller/dashboard`,PRODUCTS:`${e}/seller/products`,ORDERS:`${e}/seller/orders`,REVIEWS:`${e}/seller/reviews`,QUESTIONS:`${e}/seller/questions`},REVIEWS:{CREATE:`${e}/reviews`,LIST:t=>`${e}/products/${t}/reviews`,PENDING:`${e}/reviews/pending`},SHIPPING:{CALCULATE:`${e}/shipping/calculate`,TRACK:t=>`${e}/shipping/track/${t}`},SUPPORT:{TICKETS:`${e}/support/tickets`,TICKET:t=>`${e}/support/tickets/${t}`,ARTICLES:`${e}/support/articles`}},l=document.getElementById(\"togglePassword\"),o=document.getElementById(\"password\"),E=document.getElementById(\"eyeIcon\"),$=document.getElementById(\"eyeSlashIcon\");l?.addEventListener(\"click\",()=>{const t=o.getAttribute(\"type\")===\"password\"?\"text\":\"password\";o.setAttribute(\"type\",t),E?.classList.toggle(\"hidden\"),$?.classList.toggle(\"hidden\")});const r=document.getElementById(\"loginForm\"),d=document.getElementById(\"submitBtn\"),i=document.getElementById(\"loadingSpinner\"),a=document.getElementById(\"btnText\"),s=document.getElementById(\"email\");s?.addEventListener(\"input\",()=>{s.validity.valid&&(s.classList.remove(\"input-error\"),document.getElementById(\"emailError\")?.classList.add(\"hidden\"))});r?.addEventListener(\"submit\",async t=>{if(t.preventDefault(),!r.checkValidity()){r.reportValidity();return}d.disabled=!0,i?.classList.remove(\"hidden\"),a?.classList.add(\"hidden\");try{(await fetch(c.AUTH.LOGIN,{method:\"POST\",credentials:\"include\",headers:{\"Content-Type\":\"application/json\"},body:JSON.stringify({email:s.value,password:o.value})})).ok?window.location.href=\"/\":console.error(\"Login failed\")}catch(n){console.error(\"Error logging inn:\",n)}d.disabled=!1,i?.classList.add(\"hidden\"),a?.classList.remove(\"hidden\")});"],["E:/@ffontana/kompa-front/src/pages/auth/register.astro?astro&type=script&index=0&lang.ts","document.querySelectorAll(\".toggle-password\").forEach(t=>{t.addEventListener(\"click\",n=>{const e=n.currentTarget,i=e.getAttribute(\"data-target\"),s=document.getElementById(i),m=s.getAttribute(\"type\")===\"password\"?\"text\":\"password\";s.setAttribute(\"type\",m),e.querySelector(\".eye-icon\")?.classList.toggle(\"hidden\"),e.querySelector(\".eye-slash-icon\")?.classList.toggle(\"hidden\")})});const d=document.getElementById(\"password\"),o=document.getElementById(\"strengthBar\"),l=document.getElementById(\"strengthText\");d?.addEventListener(\"input\",()=>{const t=d.value;let n=0;t.length>=8&&n++,t.match(/[A-Z]/)&&n++,t.match(/[0-9]/)&&n++,t.match(/[^a-zA-Z0-9]/)&&n++;let e=\"0%\",i=\"bg-error\",s=\"Weak\";t.length===0?e=\"0%\":n<2?(e=\"25%\",i=\"bg-error\",s=\"Weak\"):n<3?(e=\"50%\",i=\"bg-warning\",s=\"Fair\"):n<4?(e=\"75%\",i=\"bg-info\",s=\"Good\"):(e=\"100%\",i=\"bg-success\",s=\"Strong\"),o&&(o.style.width=e,o.className=`h-full transition-all duration-300 ${i}`),l&&(l.innerText=s)});const r=document.getElementById(\"confirmPassword\"),c=document.getElementById(\"matchError\");function a(){r.value&&d.value!==r.value?(r.classList.add(\"input-error\"),c?.classList.remove(\"hidden\")):(r.classList.remove(\"input-error\"),c?.classList.add(\"hidden\"))}r?.addEventListener(\"input\",a);d?.addEventListener(\"input\",()=>{r.value&&a()});const u=document.getElementById(\"registerForm\"),g=document.getElementById(\"submitBtn\"),h=document.getElementById(\"loadingSpinner\"),f=document.getElementById(\"btnText\");document.getElementById(\"email\");u?.addEventListener(\"submit\",async t=>{if(t.preventDefault(),!u.checkValidity()||d.value!==r.value){d.value!==r.value&&a();return}g.disabled=!0,h?.classList.remove(\"hidden\"),f?.classList.add(\"hidden\")});"]],"assets":["/_astro/astro.CXuftnGC.svg","/_astro/background.Mahwsfbs.svg","/_astro/login.B-T_i3Kp.css","/favicon.svg"],"buildFormat":"directory","checkOrigin":true,"allowedDomains":[],"serverIslandNameMap":[],"key":"VL2waKNNk2DrA2UEgkUzeSFNxzqUptHlR1Su/512MvU="});
if (manifest.sessionConfig) manifest.sessionConfig.driverModule = null;

export { manifest };
