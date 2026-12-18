/* Teaching page: calm motion. GSAP + ScrollTrigger fade blocks in once as they scroll into view;
   Rough Notation draws one hand-drawn underline in the statement. Skipped for reduced motion. */
(function(){
  var calm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rn=document.querySelector('.hero .rn');
  if(rn&&window.RoughNotation){
    var col=function(){return getComputedStyle(document.documentElement).getPropertyValue('--sp-acc2').trim()||'#5ab9c1'};
    var a=RoughNotation.annotate(rn,{type:'underline',color:col(),strokeWidth:3,padding:2,animate:!calm,animationDuration:900,iterations:1});
    (document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(function(){setTimeout(function(){a.show()},calm?0:400)});
    new MutationObserver(function(){a.color=col();a.hide();a.show()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  }
  if(calm||!window.gsap||!window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  var blocks=document.querySelectorAll('.tp .principle, .tp .clip, .tp #students .cloud, .tp .board, .tp .record');
  blocks.forEach(function(el){
    gsap.from(el,{opacity:0,y:16,duration:.6,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}});
  });
})();
