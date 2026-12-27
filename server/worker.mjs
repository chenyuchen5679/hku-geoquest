// Build-time inputs are embedded by build.mjs. Sites is the trusted identity gateway.
const handleGame=gameApi({campus:PLACES,food:FOOD,grade,chooseFive,trials:previewMode?benchmarks(PLACES,FOOD,grade):[]});
const photos=new Set([...PLACES,...FOOD].map(p=>'/assets/photos/'+p.id+'.jpg'));
export default {
  async fetch(request,env) {
    const path=new URL(request.url).pathname;
    if(path.startsWith('/api/'))return handleGame(request,env.DB);
    if(request.method!=='GET'&&request.method!=='HEAD')return new Response(null,{status:405});
    const file=path==='/'?'/index.html':path;
    const reply=(value,type,cache='private, no-cache')=>new Response(request.method==='HEAD'?null:value,{headers:{
      'Content-Type':type,'Cache-Control':cache,'Referrer-Policy':'no-referrer','X-Content-Type-Options':'nosniff'
    }});
    if(Object.hasOwn(pages,file)){
      const [type,value]=pages[file];
      return reply(type==='image/webp'?Uint8Array.from(atob(value),c=>c.charCodeAt(0)):value,type);
    }
    if(photos.has(file)){
      // Only request a known public game image. Never forward cookies, headers or the query string.
      const publicPhoto='https://chenyuchen5679.github.io/hku-geoquest'+file;
      try{
        const image=await fetch(publicPhoto,{redirect:'error'});
        if(image.ok&&image.headers.get('content-type')?.startsWith('image/jpeg')){
          return reply(image.body,'image/jpeg','private, max-age=86400');
        }
      }catch{}
      return Response.redirect(publicPhoto,302);
    }
    return new Response('Not found',{status:404});
  }
};
