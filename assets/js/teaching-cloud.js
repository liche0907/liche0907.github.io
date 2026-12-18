/* Teaching page: the word cloud as live text. Sizes and colours follow the original image
   (teaching-portfolio/cloud-ink.png): navy = words for the instructor, teal = what the teaching offered.
   Each word floats slowly; motion is off when the device asks for reduced motion. */
(function(){
  var fig=document.querySelector('.tp .cloud');if(!fig)return;
  // [word, size 1-10, kind: n = about the instructor, t = what the teaching offered]
  var W=[
    ['helpful',10,'n'],['real-world examples',10,'t'],['explains clearly',8,'n'],['answers every question',8,'t'],
    ['easy to understand',8,'n'],['good examples',7,'t'],['clear',7,'n'],['knowledgeable',6,'n'],
    ['engaging',5,'n'],['clear slides',5,'t'],['visual examples',4,'t'],['understanding',4,'n'],['effective',4,'n'],
    ['approachable',4,'n'],['in-depth',4,'n'],['detailed',4,'n'],['available',3,'n'],['great',3,'n'],['nice',3,'n'],
    ['communicative',3,'n'],['responds quickly',3,'n'],['encouraging',3,'n'],['informative',3,'n'],['thorough',3,'n'],
    ['flexible',3,'n'],['caring',3,'n'],['interactive',3,'t'],['great TA',3,'t'],['relatable examples',2,'t'],['cool',3,'n'],
    ['patient',2,'n'],['fun',2,'n'],['passionate',2,'n'],['enthusiastic',2,'n'],['excellent',2,'n'],['energetic',2,'n'],
    ['professional',2,'n'],['best TA',2,'t'],['prepared',2,'n'],['organized',2,'n'],['supportive',2,'n'],['attentive',2,'n'],
    ['kind',1,'n'],['accurate',1,'n'],['awesome',1,'n'],['concise',1,'n'],['funny',1,'n'],['amazing',1,'n'],['terrific',1,'n'],
    ['brave',1,'n'],['direct',1,'n'],['friendly',1,'n'],['committed',1,'n'],['consistent',1,'n'],['incredible',1,'n'],
    ['motivated',1,'n'],['efficient',1,'n'],['intelligent',1,'n'],['fantastic',1,'n']
  ];
  var rnd=function(i){var x=Math.sin(i*9301+49297)*233280;return x-Math.floor(x)};
  // biggest words in the middle, smaller ones fanning out to both sides
  var sorted=W.map(function(w,i){return [w,(10-w[1])+rnd(i+7)*5]}).sort(function(a,b){return a[1]-b[1]}).map(function(x){return x[0]}),ord=[];
  sorted.forEach(function(w,i){if(i%2)ord.push(w);else ord.unshift(w)});
  var box=document.createElement('div');box.className='wcloud';box.setAttribute('role','list');
  box.setAttribute('aria-label','Words students used most to describe the teaching, larger means more comments');
  box.innerHTML=ord.map(function(w,i){
    var fs=(0.7+w[1]*0.34).toFixed(2),d=(5+rnd(i)*5).toFixed(1),dl=(-rnd(i+50)*8).toFixed(1),
        dx=((rnd(i+90)*2-1)*3).toFixed(1),dy=(2+rnd(i+130)*4).toFixed(1),r=((rnd(i+170)*2-1)*1.2).toFixed(2);
    return '<span role="listitem" class="w '+w[2]+(w[1]<3?' sm':'')+'" style="--fs:'+fs+'em;--d:'+d+'s;--dl:'+dl+'s;--dx:'+dx+'px;--dy:'+dy+'px;--r:'+r+'deg">'+w[0]+'</span>';
  }).join('');
  var img=fig.querySelector('img.light');if(img)img.hidden=true;
  var dark=fig.querySelector('img.dark');if(dark)dark.hidden=true;
  fig.insertBefore(box,fig.firstChild);
  // fill each line edge to edge: group words by line, then scale each line up to the full width
  var words=[].slice.call(box.children);
  function fit(){
    words.forEach(function(w){box.appendChild(w)});
    [].slice.call(box.querySelectorAll('.wrow')).forEach(function(r){r.remove()});
    var rows=[],last=null;
    words.forEach(function(w){var c=w.offsetTop+w.offsetHeight/2;
      if(last===null||Math.abs(c-last)>6){rows.push([]);last=c}rows[rows.length-1].push(w)});
    rows.forEach(function(ws){var r=document.createElement('div');r.className='wrow';box.appendChild(r);
      ws.forEach(function(w){r.appendChild(w)});
      var used=ws.reduce(function(a,w){return a+w.offsetWidth},0),gap=(ws.length-1)*parseFloat(getComputedStyle(r).columnGap||0);
      var k=Math.min(1.7,(box.clientWidth*0.97-parseFloat(getComputedStyle(box).paddingLeft)*2)/(used+gap));if(Math.abs(k-1)>.01)r.style.fontSize=k.toFixed(3)+'em';
      if(ws.length<2)r.style.justifyContent='center'});
  }
  var t;function go(){clearTimeout(t);t=setTimeout(fit,120)}
  (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(fit);
  window.addEventListener('resize',go);
})();
