(function(){
  var nav=document.querySelector('.nav');
  if(nav)addEventListener('scroll',function(){nav.classList.toggle('is-s',scrollY>10)},{passive:true});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
  document.querySelectorAll('.rv').forEach(function(n){io.observe(n)});
  function count(el){var t=+el.dataset.count,s=el.dataset.suf||'',d=1100,t0=performance.now();
    (function f(n){var p=Math.min((n-t0)/d,1);el.textContent=(el.dataset.dec?(t*p).toFixed(+el.dataset.dec):Math.round(t*p).toLocaleString('en-US'))+s;if(p<1)requestAnimationFrame(f)})(t0)}
  var co=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){count(e.target);co.unobserve(e.target)}})},{threshold:.5});
  document.querySelectorAll('[data-count]').forEach(function(n){co.observe(n)});
  document.querySelectorAll('[data-t]').forEach(function(list){
    var btns=list.querySelectorAll('[data-k]'),box=document.querySelector(list.dataset.t);
    btns.forEach(function(b){b.addEventListener('click',function(){
      btns.forEach(function(x){x.classList.toggle('is-on',x===b);x.setAttribute('aria-selected',x===b)});
      box.querySelectorAll('[data-p]').forEach(function(p){p.hidden=p.dataset.p!==b.dataset.k})})})});
  document.querySelectorAll('.acc details').forEach(function(d){d.addEventListener('toggle',function(){
    if(d.open)document.querySelectorAll('.acc details').forEach(function(o){if(o!==d)o.open=false})})});
  var m=document.querySelector('.burger'),nl=document.querySelector('.nav__links');
  if(m&&nl)m.addEventListener('click',function(){nl.classList.toggle('open')});
})();

(function(){
  var $=function(i){return document.getElementById(i)};
  function rp(n){return 'Rp '+n.toLocaleString('id-ID')}
  var P=[
   {id:1,n:'Sunday Bandana Set',f:'dog',c:'Dogs',pr:89000,img:'https://images.pexels.com/photos/4588438/pexels-photo-4588438.jpeg?auto=compress&cs=tinysrgb&w=600',d:'Soft cotton bandanas in three pastel prints. Snap closure, machine washable.',col:[['Bubblegum','#ffc6dc'],['Lilac','#d4c5ff'],['Mint','#c0f0d8']],sz:['S','M','L'],nw:1},
   {id:2,n:'Nightwalk Reflective Collar',f:'dog',c:'Dogs',pr:129000,img:'https://images.pexels.com/photos/16254917/pexels-photo-16254917.jpeg?auto=compress&cs=tinysrgb&w=600',d:'Padded collar with reflective stitching, so you can be seen on evening walks.',col:[['Midnight','#2a1f3d'],['Butter','#fff0a6'],['Mint','#c0f0d8']],sz:['S','M','L']},
   {id:3,n:'Trail Buddy Harness',f:'dog',c:'Dogs',pr:189000,img:'https://images.pexels.com/photos/15347392/pexels-photo-15347392.jpeg?auto=compress&cs=tinysrgb&w=600',d:'No pull harness with two leash points and breathable mesh lining.',col:[['Teal','#3fb8a8'],['Coral','#ff8a7a']],sz:['S','M','L','XL']},
   {id:4,n:'Cloud Nine Cat Cushion',f:'cat',c:'Cats',pr:219000,img:'https://images.pexels.com/photos/6900232/pexels-photo-6900232.jpeg?auto=compress&cs=tinysrgb&w=600',d:'A plush round cushion that cats consider a personal cloud.',col:[['Blush','#ffc6dc'],['Oat','#efe3d0']],sz:['One size'],nw:1},
   {id:5,n:'Tiny Tiger Catnip Trio',f:'cat',c:'Cats',pr:69000,img:'https://images.pexels.com/photos/8727895/pexels-photo-8727895.jpeg?auto=compress&cs=tinysrgb&w=600',d:'Three hand stitched toys filled with organic catnip.',col:[['Mixed','#d4c5ff']],sz:['One size']},
   {id:6,n:'Whisker Ceramic Bowl',f:'cat',c:'Cats',pr:99000,img:'https://images.pexels.com/photos/8473523/pexels-photo-8473523.jpeg?auto=compress&cs=tinysrgb&w=600',d:'A heavy glazed bowl that stays put. Dishwasher safe.',col:[['Cream','#fff4e0'],['Sage','#b9d8c2'],['Peach','#ffcfb0']],sz:['S','M']},
   {id:7,n:'Cosy Burrow Hamster House',f:'small',c:'Small pets',pr:79000,img:'https://images.pexels.com/photos/5241293/pexels-photo-5241293.jpeg?auto=compress&cs=tinysrgb&w=600',d:'A felt hideaway for hamsters and dwarf rabbits. Easy to wipe clean.',col:[['Oat','#efe3d0'],['Lilac','#d4c5ff']],sz:['One size']},
   {id:8,n:'Guinea Pig Snack Basket',f:'small',c:'Small pets',pr:59000,img:'https://images.pexels.com/photos/20839549/pexels-photo-20839549.jpeg?auto=compress&cs=tinysrgb&w=600',d:'A woven basket with hay and herbal treats. Sample contents.',col:[['Natural','#e6d2a8']],sz:['One size'],nw:1},
   {id:9,n:'Carry Me Sling Bag',f:'dog',c:'Dogs',pr:249000,img:'https://images.pexels.com/photos/35651203/pexels-photo-35651203.jpeg?auto=compress&cs=tinysrgb&w=600',d:'A soft carrier for small dogs and big cats. Zipper mesh roof.',col:[['Chocolate','#6b4a3a'],['Pebble','#b9b2c7']],sz:['S','M']},
   {id:10,n:'Play Date Plush Pair',f:'dog',c:'Dogs',pr:75000,img:'https://images.pexels.com/photos/14084426/pexels-photo-14084426.jpeg?auto=compress&cs=tinysrgb&w=600',d:'Two squeaky plush friends, safe for gentle chewers.',col:[['Mixed','#ffc6dc']],sz:['One size']},
   {id:11,n:'Ferret Hammock',f:'small',c:'Small pets',pr:109000,img:'https://images.pexels.com/photos/7179718/pexels-photo-7179718.jpeg?auto=compress&cs=tinysrgb&w=600',d:'A hanging fleece hammock for ferrets and rats. Fits most cages.',col:[['Grey','#b9b2c7'],['Mint','#c0f0d8']],sz:['One size']},
   {id:12,n:'Sofa Buddy Throw',f:'cat',c:'Cats',pr:159000,img:'https://images.pexels.com/photos/32106865/pexels-photo-32106865.jpeg?auto=compress&cs=tinysrgb&w=600',d:'A washable throw that keeps fur off your sofa and pets cosy on it.',col:[['Mocha','#a98467'],['Blush','#ffc6dc'],['Lilac','#d4c5ff']],sz:['M','L']}
  ];
  var F='all',fav={},bag=0,cur=null,sel={col:0,sz:0,q:1};
  var pg=$('pg');
  function render(){var l=P.filter(function(x){return F==='all'||(F==='fav'?fav[x.id]:x.f===F)});
    $('empty').hidden=l.length>0;
    pg.innerHTML=l.map(function(x){return '<article class="pcard"><div class="pcard__i" data-q="'+x.id+'" tabindex="0"><button class="wh'+(fav[x.id]?' on':'')+'" data-w="'+x.id+'" aria-label="Save to wishlist" type="button"><svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></button>'+(x.nw?'<span class="nw">New</span>':'')+'<img src="'+x.img+'" alt="'+x.n+'"><span class="pcard__q">Quick view</span></div><h3>'+x.n+'</h3><p>'+rp(x.pr)+'</p><div class="dots">'+x.col.map(function(c){return '<i style="background:'+c[1]+'" title="'+c[0]+'"></i>'}).join('')+'</div></article>'}).join('')}
  $('chips').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;F=b.dataset.f;this.querySelectorAll('button').forEach(function(x){x.classList.toggle('is-on',x===b)});render()});
  document.querySelectorAll('.bt').forEach(function(a){a.addEventListener('click',function(){F=a.dataset.f;document.querySelectorAll('#chips button').forEach(function(x){x.classList.toggle('is-on',x.dataset.f===F)});render()})});
  function toast(t){var e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){e.classList.remove('on')},1700)}
  function favc(){$('wc').textContent=Object.keys(fav).filter(function(k){return fav[k]}).length}
  pg.addEventListener('click',function(e){var w=e.target.closest('[data-w]');
    if(w){var id=w.dataset.w;fav[id]=!fav[id];favc();if(F==='fav')render();else w.classList.toggle('on',fav[id]);toast(fav[id]?'Saved to wishlist':'Removed from wishlist');return}
    var q=e.target.closest('[data-q]');if(q)openQ(+q.dataset.q)});
  pg.addEventListener('keydown',function(e){if(e.key==='Enter'){var q=e.target.closest('[data-q]');if(q)openQ(+q.dataset.q)}});
  function openQ(id){cur=P.filter(function(x){return x.id===id})[0];sel={col:0,sz:0,q:1};
    $('mi').src=cur.img;$('mi').alt=cur.n;$('mc').textContent=cur.c;$('mn').textContent=cur.n;$('mp').textContent=rp(cur.pr);$('md').textContent=cur.d;
    $('sw').innerHTML=cur.col.map(function(c,i){return '<button type="button" data-c="'+i+'" aria-label="'+c[0]+'" style="background:'+c[1]+'"></button>'}).join('');
    $('sz').innerHTML=cur.sz.map(function(s,i){return '<button type="button" data-s="'+i+'">'+s+'</button>'}).join('');
    paint();$('qn').textContent=1;$('mo').hidden=false}
  function paint(){$('cl').textContent=cur.col[sel.col][0];$('sw').querySelectorAll('button').forEach(function(b,i){b.classList.toggle('is-on',i===sel.col)});$('sz').querySelectorAll('button').forEach(function(b,i){b.classList.toggle('is-on',i===sel.sz)})}
  $('sw').addEventListener('click',function(e){var b=e.target.closest('button');if(b){sel.col=+b.dataset.c;paint()}});
  $('sz').addEventListener('click',function(e){var b=e.target.closest('button');if(b){sel.sz=+b.dataset.s;paint()}});
  $('qm').addEventListener('click',function(){sel.q=Math.max(1,sel.q-1);$('qn').textContent=sel.q});$('qp').addEventListener('click',function(){sel.q=Math.min(9,sel.q+1);$('qn').textContent=sel.q});
  $('ab').addEventListener('click',function(){bag+=sel.q;$('bc').textContent=bag;$('mo').hidden=true;toast('Added '+cur.n+' ('+cur.col[sel.col][0]+', '+cur.sz[sel.sz]+') to your bag')});
  function close(){$('mo').hidden=true}$('mx').addEventListener('click',close);$('mo').addEventListener('click',function(e){if(e.target===this)close()});addEventListener('keydown',function(e){if(e.key==='Escape')close()});
  $('bagb').addEventListener('click',function(){toast(bag?bag+' item'+(bag>1?'s':'')+' in your bag (demo)':'Your bag is empty')});
  $('nlb').addEventListener('click',function(){$('nlm').textContent='Demo only. On a live site you would get a welcome code by email.'});
  render();
})();
