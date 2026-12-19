// Optional author workspace. Files and assessments stay on this device.
export function start(papers,refresh){
 const $=id=>document.getElementById(id), panel=$('review'), toggle=$('reviewToggle')
 const api={menu,field,close}
 let author,version,records={},storageKey,focusBack,dirty=false
 const decisions=['Confirmed','Correction needed','Unclear','Insufficient access','Not applicable']
 const done=k=>records[k]?.decision
 function progress(){
  if(api.items)toggle.textContent=author+' · '+Object.keys(api.items).filter(done).length+'/'+Object.keys(api.items).length+' · Export'
 }
 function close(){
  if(dirty&&!confirm('Discard unsaved changes?'))return
  dirty=false
  panel.hidden=true
  focusBack?.focus({preventScroll:true})
 }
 function open(title,content){
  if(panel.hidden)focusBack=document.activeElement
  panel.innerHTML='<div class="line"><b id="reviewTitle"></b><button id="dismiss" aria-label="Close review">×</button></div>'+content+'<p role="alert" id="error"></p>'
  $('reviewTitle').textContent=title
  $('dismiss').onclick=close
  panel.hidden=false
  panel.scrollTop=0
  $('dismiss').focus({preventScroll:true})
 }
 function store(next){
  localStorage.setItem(storageKey,JSON.stringify(next))
  records=next
  progress()
 }
 function menu(){
  open('Author review',`
   <h2>Check the evidence independently</h2>
   <p>Load your assigned JSON file from the private paper repository. Expand a field and choose Review. Read the paper, record your own finding and its location, then compare it with the earlier extraction.</p>
   <p class="guide">Use the suggested pages as leads. Check tables, figures and supplements. If a source is missing, choose Insufficient access. A missing page suggestion cannot establish absence.</p>
   <label>Assignment file<input type="file" id="packet" accept=".json"></label>
   <div id="options" hidden><b id="who"></b>
   <div class="actions"><button id="resume" class="primary">Return to studies</button><button id="download">Export decisions</button></div>
   <label>Restore a previous export for this assignment<input type="file" id="restore" accept=".json"></label></div>
   <p>Saved only in this browser profile. Export after each session and put the file in the private verification/returns folder. Closing a private browsing session or clearing site data can erase local records.</p>`)
  if(api.items){
   $('options').hidden=false
   $('who').textContent=toggle.textContent.split(' · Export')[0]+' recorded, including flags'
   $('resume').onclick=close
   $('download').onclick=()=>{
    const a=document.createElement('a')
    a.href=URL.createObjectURL(new Blob([JSON.stringify({author,version,records},null,2)],{type:'application/json'}))
    a.download=author+'-'+new Date().toISOString().replace(/[:.]/g,'-')+'.json'
    a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
   }
   $('restore').onchange=async e=>{
    try{
     const data=JSON.parse(await e.target.files[0].text())
     if(data.author!==author||data.version!==version)throw Error('Assignment mismatch.')
     const next={...records}
     for(const [id,r] of Object.entries(data.records)){
      if(!Object.hasOwn(api.items,id)||!decisions.includes(r.decision)||!r.finding||!r.source||!r.time)throw Error('Invalid record.')
      if(next[id]&&JSON.stringify(next[id])!==JSON.stringify(r))throw Error('Conflicting decision for '+id+'. Keep both exports for reconciliation.')
      next[id]=r
     }
     store(next);refresh();menu()
    }catch(err){$('error').textContent=err.message}
   }
  }
  $('packet').onchange=async e=>{
   try{
    const data=JSON.parse(await e.target.files[0].text())
    const ids=new Set(papers.flatMap(p=>p.fields.map(f=>p.study+'-'+f.field)))
    const keys=Object.keys(data.items)
    if(!/^[a-z]+$/i.test(data.author)||!data.version||!keys.length||keys.some(k=>!ids.has(k)||!data.items[k].baseline||!data.items[k.slice(0,4)+'F01']))throw Error('Choose your assigned review packet.')
    const key='mil-review:'+data.author+':'+data.version
    const prior=JSON.parse(localStorage.getItem(key)||'{}')
    author=data.author;version=data.version;api.items=data.items;storageKey=key;records=prior
    progress();refresh();close()
   }catch(err){$('error').textContent='Unable to load assignment. '+err.message}
  }
 }
 function field(p,f,box,summary){
  const id=p.study+'-'+f.field,entry=api.items?.[id]
  if(!entry)return
  const button=document.createElement('button')
  button.className='assess'
  box.append(button)
  function update(){
   const status=done(id)
   summary.children[1].textContent=f.label+(status?' · '+status:'')
   button.textContent=status?'Edit assessment':'Review this field'
  }
  update()
  button.onclick=()=>{
   const prev=records[id]
   open(author+' · '+id,`
    <h2 id="topic"></h2><p id="pages"></p><small id="version"></small>
    <form id="check">
    <label>Your finding from the paper<textarea id="finding" rows="3" required placeholder="What did the authors measure or report? Include units and cohort."></textarea></label>
    <label>Source version and location<input required id="source" placeholder="Published PDF p. 6, Table 2, or materials searched and access gaps"></label>
    <button type="button" id="compare">Compare with extraction</button>
    <div id="comparison" hidden><p class="guide">Earlier extraction and review codes. Check each code separately. 1 = reported, 0 = absent after full review, 0* = not found with incomplete access.</p><pre id="baseline"></pre>
    <label>Assessment<select id="decision" required><option value="">Choose a decision</option></select></label>
    <label>Notes or proposed correction<textarea id="notes" rows="3" placeholder="Required for flags. Explain the correction, uncertainty or missing material."></textarea></label>
    <button class="primary">Save assessment</button></div></form>`)
   $('topic').textContent=f.label
   $('version').textContent='Indexed copy · '+entry.version
   $('pages').textContent=f.locations.length?'Suggested pages · '+[...new Set(f.locations.map(l=>l.page))].join(', '):'No mapped page. Check the full source.'
   for(const d of decisions)$('decision').add(new Option(d,d))
   const form=$('check')
   form.oninput=()=>{dirty=true}
   $('compare').onclick=()=>{
    for(const key of ['finding','source'])if(!$(key).value.trim()){$(key).focus();return}
    $('baseline').textContent=entry.baseline+'\n\n'+Object.entries(entry.indicators).map(([k,v])=>k.replaceAll('_',' ')+' = '+v).join('\n')
    $('comparison').hidden=false
    $('compare').hidden=true
    $('comparison').scrollIntoView({block:'start'})
   }
   if(prev){
    for(const key of ['finding','source','notes','decision'])$(key).value=prev[key]||''
    $('compare').click()
   }
   form.onsubmit=e=>{
    e.preventDefault()
    if($('comparison').hidden)return
    const row={time:new Date().toISOString(),previous:prev||null}
    for(const key of ['finding','source','notes','decision'])row[key]=$(key).value.trim()
    if(!row.finding||!row.source||(!row.notes&&row.decision!=='Confirmed')){
     $('error').textContent='Provide a finding and source. Explain any flag in Notes.';return
    }
    try{
     const latest=JSON.parse(localStorage.getItem(storageKey)||'{}')
     if(JSON.stringify(latest[id])!==JSON.stringify(prev))throw Error('This field changed in another tab. Reload the assignment first.')
     store({...latest,[id]:row})
     dirty=false;update();close()
    }catch(err){$('error').textContent='Save failed. '+err.message}
   }
  }
 }
 window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=true}})
 toggle.onclick=menu
 return api
}
