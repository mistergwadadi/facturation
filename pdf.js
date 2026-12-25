// Génère le PDF d'un devis/facture (jsPDF). f = document, S = entreprise.
function fabPdf(JS,f,S){
 const A=f.regime=="assujetti",d=new JS({unit:"mm",format:"a4"}),dv=f.type=="devis",W=210,M=18;let y=22;
 if(/^data:image\/png;base64,[A-Za-z0-9+\/=]+$/.test(S.logo||"")&&S.logoW>0&&S.logoH>0){
  const h=Math.min(20,60*S.logoH/S.logoW),w=h*S.logoW/S.logoH;d.addImage(S.logo,"PNG",M,10,w,h);y=40}
 const eur=n=>(n||0).toLocaleString("fr-FR",{minimumFractionDigits:2,maximumFractionDigits:2}).replace(/[\u202f\u00a0]/g," ")+" EUR";
 const dfr=x=>x?x.split("-").reverse().join("/"):"";
 const t=(s,x,yy,o)=>d.text(String(s??""),x,yy,o);
 d.setFont("helvetica","bold").setFontSize(20).setTextColor(11,95,255);t((dv?"DEVIS ":"FACTURE ")+f.num,M,y);
 d.setFont("helvetica","normal").setFontSize(10).setTextColor(60);t("Date : "+dfr(f.date),W-M,y,{align:"right"});
 y+=12;d.setTextColor(0).setFont("helvetica","bold").setFontSize(11);t(S.sn,M,y);
 d.setFont("helvetica","normal").setFontSize(10);
 [S.sa,"SIRET : "+(S.ss||""),f.regime=="assujetti"&&S.st?"N° TVA : "+S.st:"",S.sc,S.sp].filter(Boolean).forEach(l=>t(l,M,y+=5));
 let yc=y-8;d.setFont("helvetica","bold");t("Client",120,yc+=0);d.setFont("helvetica","normal");
 [f.cn,f.ca,f.ce].filter(Boolean).forEach(l=>t(l,120,yc+=5));
 y=Math.max(y,yc)+12;
 d.setFillColor(11,95,255).rect(M,y,W-2*M,8,"F");d.setTextColor(255).setFont("helvetica","bold");
 t("Description",M+2,y+5.5);t("Qté",125,y+5.5,{align:"right"});t("Prix unit."+(A?" HT":""),152,y+5.5,{align:"right"});t("Total"+(A?" HT":""),W-M-2,y+5.5,{align:"right"});
 y+=8;d.setTextColor(0).setFont("helvetica","normal");
 f.L.forEach(l=>{const dl=d.splitTextToSize(l.d,95);const h=dl.length*5+3;
  if(y+h>260){d.addPage();y=20}
  dl.forEach((x,i)=>t(x,M+2,y+5.5+i*5));t(l.q,125,y+5.5,{align:"right"});t(eur(l.pu),152,y+5.5,{align:"right"});t(eur(l.q*l.pu),W-M-2,y+5.5,{align:"right"});
  y+=h;d.setDrawColor(220).line(M,y,W-M,y)});
 y+=8;if(A){d.setFont("helvetica","normal").setFontSize(10).setTextColor(0);t("Total HT : "+eur(f.ht),W-M,y,{align:"right"});t("TVA "+String(Number(f.taux)||0).replace(".",",")+" % : "+eur(f.tva),W-M,y+5,{align:"right"});y+=11}
 d.setFont("helvetica","bold").setFontSize(13).setTextColor(0);t("TOTAL"+(A?" TTC":"")+(dv?"":" A PAYER")+" : "+eur(f.total),W-M,y,{align:"right"});
 y+=12;d.setFont("helvetica","normal").setFontSize(9).setTextColor(60);
 const tvaM=A?"":"TVA non applicable, art. 293 B du CGI.";
 const mentions=dv?[tvaM,"Devis valable 30 jours.","","Bon pour accord (date et signature du client) :"]:
  [tvaM,"Conditions : "+f.pay+".",S.si?"Virement : IBAN "+S.si:"",
   "Pas d'escompte pour paiement anticipé. En cas de retard de paiement : pénalité égale à 3 fois le taux d'intérêt légal"," et indemnité forfaitaire de recouvrement de 40 EUR."];
 mentions.forEach(l=>{if(l!==""){t(l,M,y)}y+=5});
 return d}
if(typeof module!="undefined")module.exports=fabPdf;
