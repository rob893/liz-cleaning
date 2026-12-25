export const services = [
  {slug:'regular-cleaning', name:'Regular & recurring cleaning', description:'Everyday upkeep for kitchens, bathrooms, floors and living spaces.', best:'Routine upkeep'},
  {slug:'deep-cleaning', name:'Deep cleaning', description:'Extra attention to buildup, trim, corners and overlooked details.', best:'Buildup or overdue cleaning'},
  {slug:'move-in-move-out-cleaning', name:'Move-in & move-out cleaning', description:'A detailed clean for an empty home before or after a move.', best:'An empty property'},
  {slug:'airbnb-cleaning', name:'Airbnb turnover', description:'Prepare your rental for the next guest with a checklist tailored to your space.', best:'Guest turnover'},
  {slug:'commercial-cleaning', name:'Commercial cleaning', description:'Cleaning for offices and small businesses, with a scope agreed around your needs.', best:'Offices or small businesses'}
].map(s=>({...s,href:'/services/'+s.slug+'/'}));
export const area = 'Woodstock, Holly Springs, Canton, and surrounding areas';
export const email = 'TheTidyGalCleanning@gmail.com';
export const phone = '(770) 380-7040';
