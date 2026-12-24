/* ToolPilot Firebase event collection. Public writes are constrained by firestore.rules. */
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app-check.js";

const firebaseConfig = {
  apiKey: "AIzaSyBQv39BWTyfxVT8f3yeOawL0yCMU5pME8U",
  authDomain: "toolpilot-26a24.firebaseapp.com",
  projectId: "toolpilot-26a24",
  appId: "1:867221446863:web:fd6665904e590e54f0d7ba",
  measurementId: "G-84JK55DLH1"
};
const app=initializeApp(firebaseConfig);
// App Check protects public analytics writes with reCAPTCHA Enterprise attestation.
initializeAppCheck(app,{
  provider:new ReCaptchaEnterpriseProvider("6Lfr2U8uAAAAAFbQZeXYA3RcB37kq9D8XxkaVnD-"),
  isTokenAutoRefreshEnabled:true
});
const db=getFirestore(app);
const events=collection(db,"events");
const safePath=location.pathname.slice(0,300);
function record(data){
  addDoc(events,{...data,pagePath:safePath,createdAt:serverTimestamp()})
    .catch(err=>console.warn("ToolPilot analytics event was not saved:",err.code||err.message));
}
record({eventType:"page_view"});
const providers=[
  ["hostg.xyz","Hostinger"],["elementor.com","Elementor"],["fliki.ai","Fliki"],
  ["mtr.cool","Metricool"],["systeme.io","systeme.io"],["buildyai.com","Buildy.ai"],
  ["buildy.ai","Buildy.ai"],["get.descript.com","Descript"],["descript.com","Descript"]
];
document.addEventListener("click",event=>{
  const link=event.composedPath?.().find(node=>node instanceof HTMLAnchorElement&&node.href)
    ||event.target?.closest?.("a[href]");
  if(!link)return;
  let url;try{url=new URL(link.href,location.href)}catch{return}
  const found=providers.find(([host])=>url.hostname===host||url.hostname.endsWith("."+host));
  if(!found)return;
  record({eventType:"affiliate_click",partner:found[1],destination:url.hostname,linkText:(link.textContent||"").trim().slice(0,120)});
},true);
