
(() => {
 const form=document.querySelector('#breakfast-form'),isSl=document.documentElement.lang==='sl';
 const date=form.elements.date,guests=form.elements.guests;
 const sticky=document.querySelector('.floating-reserve');if(sticky&&'IntersectionObserver' in window)new IntersectionObserver(entries=>{sticky.hidden=entries[0].isIntersecting;}).observe(form);
 const today=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Ljubljana',year:'numeric',month:'2-digit',day:'2-digit'});
 function setDay(){date.min=today.format(new Date())}
 setDay();
 window.addEventListener('pageshow',setDay);
 date.addEventListener('focus',setDay);
 if(isSl){
  const email=document.querySelector('.contact a[href^="mailto:"]');
  email.href='mailto:info@adorabreakfast.com?subject='+encodeURIComponent('Zajtrk v Vili Adora')+'&body='+encodeURIComponent('Pozdravljeni,\nprosim za potrditev mize za zajtrk.\n\nDatum: \nŠtevilo gostov: \nIme: ');
 }
 const rate=form.elements.rate;
 function total(){
  const output=document.querySelector('#party-total');
  if(guests.value==='group'){
   output.textContent=isSl?'Za 9 ali več gostov nas pokličite za dogovor.':'For 9 or more guests, call us to discuss your table.';
   return;
  }
  const amount=Number(guests.value)*Number(rate.value);
  const price=amount ? (isSl?'Skupaj za zajtrk: '+amount+' €':'Breakfast total: €'+amount)
                     : (isSl?'Vključeno v bivanje · brez doplačila':'Included in stay · no extra charge');
  output.textContent=price+' · '+guests.selectedOptions[0].text;
 }
 form.addEventListener('change',total);
 window.addEventListener('pageshow',total);
 total();
 const details=document.querySelector('#request-details'),fallback=document.querySelector('.request-fallback'),status=document.querySelector('#form-status'),copy=document.querySelector('#copy-request');
 if(isSl){copy.textContent='Kopirajte povpraševanje';fallback.querySelector('label').childNodes[0].nodeValue='Podatki povpraševanja';fallback.querySelector('a').textContent='Odprite e-pošto';fallback.querySelector('p').textContent='Če se e-poštna aplikacija ne odpre, kopirajte podatke v e-pošto na info@adorabreakfast.com ali nas pokličite.';document.querySelector('.contact a[href^="mailto:"]').textContent='E-pošta: info@adorabreakfast.com';document.querySelector('.contact a[href^="tel:"]').textContent='Pokličite: +386 51 603 858';}
 form.addEventListener('input',()=>{
  fallback.hidden=true;details.value='';fallback.querySelector('a').href='mailto:info@adorabreakfast.com';
  status.textContent='';
 });
 form.addEventListener('submit',e=>{
  e.preventDefault();setDay();if(!form.reportValidity())return;
  const labels=isSl?['Ime','Datum','Gostje','Cena zajtrka','Želeno mesto','Opombe']:['Name','Date','Guests','Breakfast rate','Preferred seating','Notes'];
  const values=[form.elements.name.value.trim(),date.value,guests.options[guests.selectedIndex].text,rate.selectedOptions[0].text,form.elements.seating.value,form.elements.notes.value];
  details.value=labels.map((x,i)=>x+': '+values[i]).join('\n')+'\n'+document.querySelector('#party-total').textContent;
  const url='mailto:info@adorabreakfast.com?subject='+encodeURIComponent((isSl?'Povpraševanje za zajtrk — ':'Breakfast table request — ')+date.value)+'&body='+encodeURIComponent(details.value);
  fallback.hidden=false;fallback.querySelector('a').href=url;
  status.textContent=isSl?'Osnutek je pripravljen. Pošljite e-pošto; rezervacija še ni potrjena.':'Draft ready. Open your email app and send the request. We’ll reply to confirm your table.';
  // Keep the draft and copy option visible if the device has no mail handler.
  const open=fallback.querySelector('a');
  open.focus({preventScroll:true});
  fallback.scrollIntoView({block:'center'});
 });
 copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(details.value);status.textContent=isSl?'Podatki so kopirani. Prilepite jih v e-pošto in jo pošljite.':'Request copied. Paste it into your email and send it.';}catch{details.focus();details.select();status.textContent=isSl?'Označite in kopirajte podatke ter jih pošljite po e-pošti.':'Select and copy these details, then send them by email.';}});
})();
