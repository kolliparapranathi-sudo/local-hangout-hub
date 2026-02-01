const fs = require('fs');
const path = require('path');
const http = require('http');
const https = require('https');

function checkUrl(url){
  return new Promise(resolve => {
    if (!url) return resolve({url, ok:false, status:0, reason:'empty'});
    if (/^https?:\/\//i.test(url)){
      try{
        const lib = url.startsWith('https') ? https : http;
        const req = lib.request(url, {method:'HEAD', timeout:5000}, res=>{
          resolve({url, ok: res.statusCode>=200 && res.statusCode<400, status: res.statusCode});
        });
        req.on('error', err=> resolve({url, ok:false, status:0, reason: err.message}));
        req.on('timeout', ()=> { req.destroy(); resolve({url, ok:false, status:0, reason:'timeout'}); });
        req.end();
      }catch(e){ resolve({url, ok:false, status:0, reason: e.message}); }
    } else {
      const p = path.join(__dirname, '..', url);
      const exists = fs.existsSync(p);
      resolve({url, ok: exists, status: exists?200:404, local: true});
    }
  });
}

(async ()=>{
  const dataPath = path.join(__dirname, '..', 'data.json');
  const raw = fs.readFileSync(dataPath,'utf8');
  const places = JSON.parse(raw);
  const checks = [];
  for (const p of places){
    const urls = new Set();
    if (p.image) urls.add(p.image);
    if (Array.isArray(p.images)) p.images.forEach(u=>urls.add(u));
    for (const u of urls) checks.push({place: p.name, city: p.city, url: u});
  }

  const results = [];
  for (const c of checks){
    // eslint-disable-next-line no-await-in-loop
    const r = await checkUrl(c.url);
    results.push(Object.assign({}, c, r));
  }

  const broken = results.filter(r=>!r.ok);
  console.log('Checked', results.length, 'images. Broken:', broken.length);
  if (broken.length) console.log('\nBroken list:\n', JSON.stringify(broken, null, 2));
  else console.log('All images OK');
  process.exit(broken.length?2:0);
})();
