(async()=>{
  const appPath=new URL('./',location.href).pathname;
  try{
    const registrations=await navigator.serviceWorker?.getRegistrations?.()||[];
    await Promise.all(registrations.filter(reg=>new URL(reg.scope).pathname===appPath).map(reg=>reg.unregister()));
    const names=await caches.keys();
    await Promise.all(names.filter(name=>name.startsWith('morrow-')).map(name=>caches.delete(name)));
    document.querySelector('#status').textContent='Cache refreshed. Opening the updated workspace…';
  }catch{
    document.querySelector('#status').textContent='Opening the updated workspace…';
  }
  location.replace('./?preview=updated-'+Date.now());
})();
