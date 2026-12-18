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
  // Arrange: pack words into lines of equal width (largest words first, smaller ones filling the space),
  // put the lines with the biggest words in the middle, centre the biggest word of each line,
  // then stretch each line by a small amount so it reaches both edges.
  var words=[].slice.call(box.children);
  words.forEach(function(w,i){w._sz=+W.filter(function(x){return x[0]===w.textContent})[0][1]});
  function fit(){
    words.forEach(function(w){w.style.fontSize='';box.appendChild(w)});
    [].slice.call(box.querySelectorAll('.wrow')).forEach(function(r){r.remove()});
    var cs=getComputedStyle(box),A=box.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight)-2,
        g=parseFloat(cs.fontSize)*.6;
    words.forEach(function(w){w._w=w.getBoundingClientRect().width});
    var total=words.reduce(function(a,w){return a+w._w+g},0),R=Math.max(1,Math.ceil(total/(A*.94)));
    var byBig=words.slice().sort(function(a,b){return b._w-a._w}),rows=[];
    for(var i=0;i<R;i++)rows.push({ws:[],len:-g});
    // spread the R widest words one per line, then place each next word on the line with the most room
    byBig.forEach(function(w){
      var best=null;rows.forEach(function(r){if(!best||r.len<best.len)best=r});
      if(best.len+g+w._w>A&&best.ws.length){best={ws:[],len:-g};rows.push(best)}
      best.ws.push(w);best.len+=g+w._w});
    // lines with the biggest words in the middle
    rows.forEach(function(r){r.m=Math.max.apply(null,r.ws.map(function(w){return w._sz+w._w/1e4}))});
    var srt=rows.slice().sort(function(a,b){return b.m-a.m}),ord=[];
    srt.forEach(function(r,i){if(i%2)ord.push(r);else ord.unshift(r)});
    ord.forEach(function(r,ri){
      var ws=r.ws.slice().sort(function(a,b){return b._w-a._w}),line=[];
      ws.forEach(function(w,i){if(i%2===(ri%2))line.push(w);else line.unshift(w)});
      var el=document.createElement('div');el.className='wrow';box.appendChild(el);
      line.forEach(function(w){el.appendChild(w)});
      var k=Math.min(1.12,A/(r.len+0.0001));
      if(Math.abs(k-1)>.005)line.forEach(function(w){w.style.fontSize='calc(var(--fs) * '+k.toFixed(3)+')'});
      if(line.length<2)el.style.justifyContent='center';
    });
  }
  var t,lastW=0;function go(){clearTimeout(t);t=setTimeout(function(){if(box.clientWidth!==lastW){lastW=box.clientWidth;fit()}},150)}
  (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){lastW=box.clientWidth;fit()});
  window.addEventListener('resize',go);
})();
