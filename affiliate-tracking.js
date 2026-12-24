/* ToolPilot affiliate click events for Google Tag Manager.
   Sends provider and page context only; never sends search queries or personal data. */
(function(){
  window.dataLayer=window.dataLayer||[];
  const providers=[
    {host:"hostg.xyz",name:"Hostinger"},
    {host:"elementor.com",name:"Elementor"},
    {host:"fliki.ai",name:"Fliki"},
    {host:"mtr.cool",name:"Metricool"},
    {host:"systeme.io",name:"systeme.io"},
    {host:"buildyai.com",name:"Buildy.ai"},
    {host:"buildy.ai",name:"Buildy.ai"},
    {host:"get.descript.com",name:"Descript"},
    {host:"descript.com",name:"Descript"}
  ];
  document.addEventListener("click",function(event){
    const link=event.target.closest("a[href]");
    if(!link)return;
    let url;
    try{url=new URL(link.href,window.location.href)}catch(error){return}
    const provider=providers.find(item=>url.hostname===item.host||url.hostname.endsWith("."+item.host));
    if(!provider)return;
    window.dataLayer.push({
      event:"toolpilot_affiliate_click",
      affiliate_partner:provider.name,
      affiliate_destination:url.hostname,
      affiliate_link_text:(link.textContent||"").trim().slice(0,100),
      page_path:window.location.pathname
    });
  },true);
})();