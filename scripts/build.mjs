import fs from 'node:fs';
const root=new URL('../',import.meta.url);
const data=JSON.parse(fs.readFileSync(new URL('jobs.json',root),'utf8'));
const jobs=data.jobs;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmtDate=d=>new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(d+'T00:00:00Z'));
const categories=['AI & Data Science','Software Engineering','Data Engineering & Analytics','Infrastructure','Manufacturing'];
const isActive=j=>j.listingStatus==='confirmed-active'&&!!j.applicationUrl;
const cards=jobs.filter(j=>j.listingStatus!=='closed').map(j=>{
  const active=isActive(j), search=[j.title,j.category,...j.skills].join(' ');
  const url=active?j.applicationUrl:j.portalUrl;
  if(new URL(url).hostname!=='apply.ford.com') throw new Error('Non-official Ford apply destination');
  return `<li class="job" data-search="${esc(search)}" data-category="${esc(j.category)}" data-active="${active}"><div class="card-top"><span class="tag">${esc(j.category)}</span><span class="status${active?' active':''}">${active?'Hiring · confirmed':'Recent listing · check status'}</span></div><h3>${esc(j.title)}</h3><p class="meta"><strong>Experience:</strong> ${esc(j.experience)}</p><p class="meta"><strong>Location:</strong> ${esc(j.location)}${j.workMode?' · '+esc(j.workMode)+' (listed)':''}</p><p class="meta"><strong>Posted:</strong> <time datetime="${esc(j.postingDate)}">${fmtDate(j.postingDate)}</time></p><p class="role-desc">${esc(j.description)}</p><div class="skills">${j.skills.map(s=>`<span>${esc(s)}</span>`).join('')}</div><div class="card-bottom"><a class="apply" href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="${active?'Apply for ':'Check availability for '}${esc(j.title)} at Ford">${active?'Apply Now':'View Official Careers Portal'} ↗</a></div></li>`
}).join('\n');
const listed=jobs.filter(j=>j.listingStatus!=='closed');
const vars={COUNT:String(listed.length),ACTIVE:String(listed.filter(isActive).length),DATE:data.lastChecked,DATE_LABEL:fmtDate(data.lastChecked),CHIPS:categories.map(c=>`<button class="chip" type="button" aria-pressed="false" data-category="${esc(c)}">${esc(c)}</button>`).join(''),CARDS:cards};
const template=fs.readFileSync(new URL('scripts/template.html',root),'utf8');
fs.writeFileSync(new URL('index.html',root),template.replace(/\{\{([A-Z_]+)\}\}/g,(_,key)=>vars[key]??''));
console.log(`Generated ${listed.length} listing cards; ${vars.ACTIVE} confirmed active.`);
