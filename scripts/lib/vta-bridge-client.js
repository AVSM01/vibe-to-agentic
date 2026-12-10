/*vta-bridge:start*/
(function(){
var LOG=[],MAXLOG=14,root=document.querySelector('main')||document.body;
var lessonMeta=document.querySelector('meta[name="vta-lesson"]'),LESSON=lessonMeta?lessonMeta.content:'unknown';
var tokenMeta=document.querySelector('meta[name="vta-token"]'),TOKEN=tokenMeta?tokenMeta.content:'';
var BRIDGE=!!TOKEN&&location.protocol==='http:'&&(location.hostname==='127.0.0.1'||location.hostname==='localhost');
var CHAT=typeof window.sendPrompt==='function',listening=false;
function mk(tag,props,kids){var e=document.createElement(tag);for(var k in props||{}){if(k==='text')e.textContent=props[k];else if(k==='class')e.className=props[k];else e.setAttribute(k,props[k])}(kids||[]).forEach(function(c){e.appendChild(c)});return e}
function nameOf(el){var a=el.getAttribute('aria-label');if(a)return a;if(el.id){var f=document.querySelector('label[for="'+el.id+'"]');if(f)return f.textContent.replace(/\s+/g,' ').trim()}var p=el.closest('label');return p?p.textContent.replace(/\s+/g,' ').trim():(el.name||el.type||'control')}
function note(t){var last=LOG[LOG.length-1];if(last&&last.t===t){last.n++}else{LOG.push({t:t,n:1});if(LOG.length>MAXLOG)LOG.shift()}}
function inShare(el){return !!(el.closest&&el.closest('#vta-share'))}
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button');if(b&&!inShare(b))note('pressed "'+b.textContent.replace(/\s+/g,' ').trim().slice(0,40)+'"')},true);
document.addEventListener('change',function(e){var t=e.target;if(!t||!t.matches||!t.matches('input,select,textarea')||inShare(t))return;var n=nameOf(t).slice(0,60);
if(t.type==='checkbox')note('turned "'+n+'" '+(t.checked?'on':'off'));else if(t.type==='radio')note('chose "'+n+'"');else note('set "'+n+'" to "'+String(t.value).slice(0,80)+'"')},true);
var words=mk('textarea',{id:'vta-words',rows:'3',style:'width:100%;max-width:34rem'}),preview=mk('pre'),status=mk('p',{role:'status',class:'mut'}),channel=mk('p',{class:'mut'});
function summary(){var title=document.title.replace(/ \(interactive explainer\)$/,'');
var acts=LOG.map(function(a){return a.t+(a.n>1?' x'+a.n:'')});
var live=[].slice.call(document.querySelectorAll('[aria-live]')).filter(function(n){return !inShare(n)}).map(function(n){return n.textContent.replace(/\s+/g,' ').trim()}).filter(Boolean).join(' | ').slice(0,700);
return ['VTA explainer report','Lesson: '+LESSON+' '+title,'What I did: '+(acts.length?acts.join('; '):'(nothing yet)'),'On screen now: '+(live||'(nothing)'),'In my own words: '+(words.value.trim()||'(not written)')].join('\n')}
function say(m){status.textContent=m}
function send(){var s=summary(),was=listening;
if(CHAT){window.sendPrompt(s);say('Sent to your tutor in this chat.');return}
if(BRIDGE){fetch('/vta-report',{method:'POST',headers:{'X-VTA-Token':TOKEN,'Content-Type':'text/plain'},body:JSON.stringify({lesson:LESSON,text:s})}).then(function(r){say(!r.ok?'The tutor bridge refused the message. Use Copy summary instead.':was?'Sent. Your tutor has it and will reply in the chat.':'Saved, but your tutor was not waiting. Type "sent" in the chat so it picks this up, or use Copy summary.')},function(){say('Could not reach the tutor bridge. Use Copy summary instead.')})}}
function copy(){var s=summary();
function fallback(){var ta=mk('textarea',{readonly:'',tabindex:'-1','aria-hidden':'true',style:'position:fixed;opacity:0;top:0'});ta.value=s;document.body.appendChild(ta);ta.select();var ok=false;try{ok=document.execCommand('copy')}catch(x){}document.body.removeChild(ta);say(ok?'Copied. Paste it into your tutor chat.':'Could not copy automatically. Open "Preview what will be shared", select the text and copy it.')}
if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(s).then(function(){say('Copied. Paste it into your tutor chat.')},fallback)}else fallback()}
var sendBtn=mk('button',{type:'button',text:'Send to my tutor'}),copyBtn=mk('button',{type:'button',class:'ghost',text:'Copy summary'});
sendBtn.addEventListener('click',send);copyBtn.addEventListener('click',copy);
if(!(CHAT||BRIDGE))sendBtn.hidden=true;
function paint(){channel.textContent=CHAT?'Connected to this chat: Send goes straight to your tutor.':BRIDGE?(listening?'Your tutor is waiting: Send goes straight to your session.':'Your tutor is not waiting right now. Send saves your summary; tell your tutor in the chat, or use Copy summary.'):'Not connected to your tutor from here, so copy the summary and paste it into the chat.'}
function poll(){fetch('/vta-status').then(function(r){return r.json()}).then(function(j){listening=!!j.listening;paint()},function(){listening=false;paint()})}
paint();if(BRIDGE){poll();setInterval(poll,3000)}
var det=mk('details',{},[mk('summary',{text:'Preview what will be shared'}),preview]);
function refresh(){preview.textContent=summary()}
det.addEventListener('toggle',refresh);words.addEventListener('input',refresh);
var sec=mk('section',{id:'vta-share',class:'card','aria-labelledby':'vta-share-h'},[
mk('h2',{id:'vta-share-h',text:'Share with your tutor'}),
mk('p',{class:'mut',text:'Your tutor cannot see this page. Say what you expected and what you noticed, then send or copy the summary.'}),
mk('label',{for:'vta-words',text:'What did you expect, and what did you notice?'}),mk('br'),words,
mk('div',{class:'row',style:'margin-top:.5rem'},[sendBtn,copyBtn]),status,channel,det]);
root.insertBefore(sec,root.querySelector('.note'));refresh();
})();
/*vta-bridge:end*/
