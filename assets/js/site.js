// Click-to-enlarge for notebook pages and photos marked with data-src.
(function(){
var d=document.getElementById('viewer');
if(!d)return;
var img=document.getElementById('viewer-img');
document.querySelectorAll('[data-src]').forEach(function(b){
b.addEventListener('click',function(){
img.src=b.dataset.src;img.alt=b.dataset.alt||'';
try{d.showModal();}catch(e){d.setAttribute('open','');}
});
});
document.getElementById('viewer-close').addEventListener('click',function(){d.close();});
d.addEventListener('click',function(e){if(e.target===d)d.close();});
})();
