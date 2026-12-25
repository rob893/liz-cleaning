export function enableQuotes(form:HTMLFormElement,service:HTMLSelectElement,method:HTMLSelectElement){
  const endpoint=form.dataset.endpoint;
  const button=form.querySelector<HTMLButtonElement>('button[type=submit]')!;
  const status=form.querySelector<HTMLParagraphElement>('.feedback')!;
  const configured=!!endpoint && /^https:\/\/formspree\.io\/f\/[a-z0-9]{6,32}$/.test(endpoint);
  let busy=false;
  let done=false;
  button.disabled=!configured;

  function notify(message:string,error=false){
    status.textContent=message;
    status.classList.toggle('error',error);
    status.focus();
  }
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    if(!endpoint || !configured || busy || done || !form.reportValidity())return;
    const raw=new FormData(form);
    if(raw.get('_gotcha'))return;
    const fields:Record<string,string>={};
    raw.forEach((value,key)=>{
      if(typeof value==='string' && value.trim() && key!=='Extras')fields[key]=value.trim();
    });
    const extras=raw.getAll('Extras');
    if(extras.length)fields.Extras=extras.join(', ');
    fields.service=service.selectedOptions[0].text;
    fields['Preferred contact']=method.selectedOptions[0].text;
    fields.subject='New Tidy Gals website quote request — '+fields.service;
    fields._gotcha='';
    busy=true;
    button.disabled=true;
    form.setAttribute('aria-busy','true');
    form.querySelectorAll('fieldset').forEach(f=>f.disabled=true);
    button.textContent='Sending…';
    status.textContent='';
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),25000);
    try{
      const response=await fetch(endpoint,{
        method:'POST',headers:{Accept:'application/json','Content-Type':'application/json'},
        body:JSON.stringify(fields),signal:controller.signal,redirect:'error',credentials:'omit'
      });
      if(response.status===429){
        notify('The form has reached its limit. Please try again later, or call or email us directly.',true);
        return;
      }
      if(!response.ok)throw Error();
      const result=await response.json();
      if(result?.ok!==true || result.errors?.length)throw Error();
      done=true;
      form.reset();
      form.querySelectorAll<HTMLElement>("fieldset, .privacy, p:not(.feedback)").forEach(el=>el.hidden=true);
      notify('Thank you! Your quote request has been received. We’ll be in touch to discuss your cleaning needs.');
    }catch{
      notify('We couldn’t send your request. Please try again, or call or email us directly.',true);
    }finally{
      clearTimeout(timeout);
      busy=false;
      form.removeAttribute('aria-busy');
      form.querySelectorAll('fieldset').forEach(f=>f.disabled=done);
      button.disabled=done;
      button.textContent=done?'Request received':'Request my quote';
    }
  });
}
