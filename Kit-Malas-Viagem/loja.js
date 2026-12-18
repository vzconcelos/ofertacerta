'use strict';
const $ = id => document.getElementById(id);
const {cores, tamanhos, precoOriginal, preco, checkout, whatsapp} = window.LOJA;
const pictograms = {
  truck: '<path d="M3 17H2V5h13v12H8m7-9h4l3 5v4h-1m-6 0h1.5M15 13h7"/><circle cx="5.5" cy="17.5" r="2.5"/><circle cx="19" cy="17.5" r="2.5"/>',
  home: '<path d="m3 10 9-7.5 9 7.5v10a1 1 0 0 1-1 1h-5.5v-7h-5v7H4a1 1 0 0 1-1-1Z"/>',
  right:'<path d="m9 5 7 7-7 7"/>', left:'<path d="m15 5-7 7 7 7"/>',
  share:'<circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><circle cx="5" cy="12" r="3"/><path d="m7.7 10.6 7.6-4.2M7.7 13.4l7.6 4.2"/>',
  cart:'<path d="M1.5 3.5h2.8l2.4 11a2 2 0 0 0 2 1.5h9.2a2 2 0 0 0 2-1.5l2-8H5.2"/><circle cx="9" cy="20" r="1.25"/><circle cx="18" cy="20" r="1.25"/>',
  cartPlus:'<path d="M1.5 3.5h2.8l2.4 11a2 2 0 0 0 2 1.5h9.2a2 2 0 0 0 2-1.5l2-8H5.2M11 11h5m-2.5-2.5v5"/><circle cx="9" cy="20" r="1.25"/><circle cx="18" cy="20" r="1.25"/>',
  heart:'<path d="M20.6 4.9a5.6 5.6 0 0 0-8 0L12 5.6l-.7-.7a5.6 5.6 0 0 0-7.9 7.9l8.6 8.1 8.6-8.1a5.6 5.6 0 0 0 0-7.9Z"/>',
  expand:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>',
  star:'<path d="M10.97 2.5a1.14 1.14 0 0 1 2.06 0l2.69 5.45 6.01.87a1.15 1.15 0 0 1 .64 1.96l-4.35 4.25 1.03 5.99a1.15 1.15 0 0 1-1.67 1.21L12 19.39l-5.38 2.84a1.15 1.15 0 0 1-1.67-1.21l1.03-5.99-4.35-4.25a1.15 1.15 0 0 1 .64-1.96l6.01-.87z"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.3"/>',
  tag:'<path d="M3 4a1 1 0 0 1 1-1h8l9 9a1.5 1.5 0 0 1 0 2l-7 7a1.5 1.5 0 0 1-2 0l-9-9Z"/><circle cx="7.9" cy="7.9" r="1.25"/>',
  ruler:'<g transform="rotate(-45 12 12)"><rect x="1.5" y="7.5" width="21" height="9" rx="1.5"/><path d="M6 8v3m4-3v2m4-2v3m4-3v2"/></g>',
  minus:'<path d="M5 12h14"/>',plus:'<path d="M5 12h14m-7-7v14"/>',
  check:'<path d="m5 12 4.6 4.6L19.5 7"/>',x:'<path d="m6 6 12 12M6 18 18 6"/>',
  case:'<rect x="5" y="6" width="14" height="15" rx="2.8"/><path d="M9 6V2h6v4M9 10v7m3-7v7m3-7v7m-7 4v1.5m8-1.5v1.5"/>',
  wheel:'<path d="M3 10a9 9 0 0 1 16.9-2.5L21 10m0-5v5h-5M21 14a9 9 0 0 1-16.9 2.5L3 14m0 5v-5h5"/><circle cx="12" cy="12" r="3"/>',
  vanity:'<rect x="2" y="7" width="20" height="14" rx="3.5"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M2 12h20m-6.5 0v2.5"/>',
  remove:'<path d="M3 6h18M5 6l1.2 14a1.3 1.3 0 0 0 1.3 1.2h9a1.3 1.3 0 0 0 1.3-1.2L19 6M9 6V3h6v3m-5 4v7m4-7v7"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h1"/>'
};
const icon = name => '<svg aria-hidden="true" viewBox="0 0 24 24">'+pictograms[name]+'</svg>';
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML=icon(el.dataset.icon));
$('stars').innerHTML=icon('star').repeat(5);
const money = n => (n/100).toLocaleString('pt-BR',{style:'currency', currency:'BRL'});
const imagePath = id => 'assets/'+id+'.webp';
const color = id => cores.find(c=>c.id===id);
const read = (key, fallback) => {try{return JSON.parse(localStorage.getItem('kit3-'+key)) ?? fallback}catch{return fallback}};
const save = (key, value) => {try{localStorage.setItem('kit3-'+key,JSON.stringify(value))}catch{}};
let timer;
function toast(message){
  clearTimeout(timer);
  $('notice').textContent=message;
  $('notice').classList.add('visible');
  timer=setTimeout(()=>$('notice').classList.remove('visible'),2700);
}
const panel=$('panel'), viewer=$('viewer'), body=$('panelBody'), foot=$('panelFoot');
function openPanel(title,content,actions='',type=''){
  panel.className=type;
  $('panelTitle').textContent=title;
  body.innerHTML=content;
  foot.innerHTML=actions;
  body.scrollTop=0;
  if(!panel.open)panel.showModal();
}
for(const d of [panel,viewer]){
  d.querySelector('[data-close]').onclick=()=>d.close();
  d.addEventListener('click',e=>{if(e.target===d)d.close()});
}
const pageParams=new URLSearchParams(location.search);
let selected=color(pageParams.get('cor'))||cores[0];
let size=tamanhos[Number(pageParams.get('tamanho'))]?Number(pageParams.get('tamanho')):0;
let index=0;
const photos=[
  ['rose','Kit completo em rosé'],
  ['interior','Parte interna da mala'],
  ['necessaire','Nécessaire de 12″ em rosé'],
  ['roda','Detalhe da roda 360°'],
  ['viagem','Kit rosé no aeroporto']
];
function showPhoto(n){
  index=(n+photos.length)%photos.length;
  const [src,desc]=photos[index];
  $('mainPhoto').src=imagePath(src);
  $('mainPhoto').alt=desc;
  $('sample').hidden=selected.id==='rose'||index===0;
  $('counter').textContent=(index+1)+' / '+photos.length;
  const caption=(index+1)+' de '+photos.length+' · '+desc;
  $('galleryLive').textContent=$('photoCaption').textContent=caption;
  $('zoomArea').classList.remove('zoomed');
  $('zoomArea').scrollTo(0,0);
  if(viewer.open){$('bigPhoto').src=imagePath(src);$('bigPhoto').alt=desc}
  Array.from($('thumbs').children).forEach((t,i)=>t.setAttribute('aria-pressed',i===index));
}
$('thumbs').innerHTML=photos.map(([id,label],i)=>'<button class="thumb" aria-label="'+label+'" data-photo="'+i+'"><img src="'+imagePath(id)+'" alt="" draggable="false"></button>').join('');
$('thumbs').onclick=e=>{
  const t=e.target.closest('button');
  if(t)showPhoto(Number(t.dataset.photo));
};
document.querySelectorAll('[data-move]').forEach(b=>b.onclick=()=>showPhoto(index+Number(b.dataset.move)));
document.addEventListener('keydown',e=>{
  if(panel.open||(!viewer.open&&!e.target.closest('.gallery')))return;
  if(['ArrowLeft','ArrowRight'].includes(e.key)){
    e.preventDefault();showPhoto(index+(e.key==='ArrowRight'?1:-1));
  }
});
let skipClick=0;
for (const area of [$('picture'),$('zoomArea')]){
  let begin;
  area.addEventListener('touchstart',e=>{
    begin=e.touches.length===1&&!area.classList.contains('zoomed')?e.touches[0]:null;
  },{passive:true});
  area.addEventListener('touchend',e=>{
    if(!begin)return;
    const tx=e.changedTouches[0].clientX-begin.clientX;
    const ty=e.changedTouches[0].clientY-begin.clientY;
    if(Math.abs(tx)>40 && Math.abs(tx)>1.3*Math.abs(ty)){showPhoto(index+(tx<0?1:-1));skipClick=Date.now()+330}
    begin=null;
  },{passive:true});
}
$('enlarge').onclick=$('expand').onclick=()=>{
  if(Date.now()<skipClick)return;
  viewer.showModal();showPhoto(index);
};
$('bigPhoto').onclick=e=>{
  if(Date.now()<skipClick)return;
  const area=$('zoomArea'), rect=area.getBoundingClientRect();
  const zoom=area.classList.toggle('zoomed');
  if(zoom)area.scrollTo((e.clientX-rect.left)*1.9-rect.width/2,(e.clientY-rect.top)*1.9-rect.height/2);
  else area.scrollTo(0,0);
};
document.querySelector('.lightbox').onclick=e=>{if(e.target.classList.contains('lightbox'))viewer.close()};
function markFavorite(on){
  $('favorite').setAttribute('aria-pressed',on);
  $('favorite').setAttribute('aria-label',on?'Remover dos favoritos':'Salvar nos favoritos');
}
markFavorite(read('favorito',false)===true);
$('favorite').onclick=()=>{
  const on=$('favorite').getAttribute('aria-pressed')==='false';
  save('favorito',on);markFavorite(on);
  toast(on?'Kit salvo nos favoritos':'Kit removido dos favoritos');
};
$('colors').innerHTML=cores.map(c=>'<button class="swatch" aria-label="'+c.nome+'" title="'+c.nome+'" data-id="'+c.id+'"><span style="background:'+c.hex+'">'+icon('check')+'</span></button>').join('');
function selectColor(c){
  selected=c;
  $('colorName').textContent=c.nome;
  document.querySelectorAll('.swatch').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===c.id));
  photos[0]=[c.id,'Kit completo em '+c.nome.toLowerCase()];
  const first=$('thumbs').firstElementChild;
  first.setAttribute('aria-label',photos[0][1]);
  first.querySelector('img').src=imagePath(c.id);
  showPhoto(0);
}
$('colors').onclick=e=>{const b=e.target.closest('button');if(b)selectColor(color(b.dataset.id))};
selectColor(selected);
$('sizes').innerHTML=tamanhos.map((s,i)=>'<button class="size" data-size="'+i+'">'+s+'</button>').join('');
function selectSize(n){
  size=n;
  document.querySelectorAll('[data-size]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.size===size));
}
$('sizes').onclick=e=>{if(e.target.closest('button'))selectSize(+e.target.closest('button').dataset.size)};
selectSize(size);
function showGuide(){
  const desc=['Mala de 18″ com 45 × 33 × 25 cm e mala de 20″ com 50 × 37 × 25 cm.','Duas malas maiores, de aproximadamente 48 e 52 cm em altura nominal.'];
  openPanel('Guia de medidas','<p>Os tamanhos são indicados em polegadas. Os dois conjuntos incluem uma nécessaire de 12″.</p>'+tamanhos.map((s,i)=>'<button class="guide-option" data-size="'+i+'" aria-pressed="'+(i===size)+'"><strong>'+s+icon('check')+'</strong><span>'+desc[i]+'</span></button>').join('')+'<p>As medidas nominais das malas podem variar com as alças e rodas. Antes de viajar, consulte o limite da companhia aérea.</p>','<button class="btn primary" id="apply">Confirmar tamanho</button>');
  let pending=size;
  body.querySelectorAll('[data-size]').forEach(b=>b.onclick=()=>{
    pending=Number(b.dataset.size);
    body.querySelectorAll('[data-size]').forEach(el=>el.setAttribute('aria-pressed',el===b));
  });
  $('apply').onclick=()=>{selectSize(pending);panel.close();$('sizeGuide').focus()};
}
$('sizeGuide').onclick=document.querySelector('.open-guide').onclick=showGuide;
$('source').onclick=()=>{
  openPanel('Avaliação do produto','<p>A nota de 4,9 de 5 e os 182 itens vendidos são dados do anúncio original do kit, registrados em 17/12/2026. As vendas desta página não entram nessa contagem.</p>','<button class="btn primary" id="ok">Entendi</button>');
  $('ok').onclick=()=>panel.close();
};
const quantity = n => Math.min(99,Math.max(1,Math.floor(Number(n)||1)));
function setQty(n){
  const v=quantity(n);
  $('qty').value=v;
  $('minus').disabled=v<=1;
  $('plus').disabled=v>=99;
  $('originalAmount').textContent=money(v*precoOriginal);
  $('amount').textContent=(v*preco/100).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
}
$('qty').onchange=()=>setQty($('qty').value);
$('qty').oninput=()=>{if($('qty').value!=='')setQty($('qty').value)};
$('minus').onclick=()=>setQty(Number($('qty').value)-1);
$('plus').onclick=()=>setQty(Number($('qty').value)+1);
setQty(1);
async function copy(text,msg){
  try{
    await navigator.clipboard.writeText(text);
    if(panel.open)panel.close();
    toast(msg);
  }catch{
    openPanel('Copiar texto','<p>Selecione e copie o conteúdo abaixo.</p><textarea class="copy-box" id="plain" rows="6" readonly></textarea>','<button id="back" class="btn primary">Fechar</button>');
    $('plain').value=text;$('plain').focus();$('plain').select();$('back').onclick=()=>panel.close();
  }
}
$('share').onclick=async()=>{
  const url=new URL(location.href);
  url.search='';url.hash='';
  url.searchParams.set('cor',selected.id);url.searchParams.set('tamanho',size);
  const title=$('title').textContent;
  if(navigator.share){
    try{await navigator.share({title,text:title+' · '+selected.nome+' · '+tamanhos[size],url:url.href});return}
    catch(err){if(err.name==='AbortError')return}
  }
  await copy(url.href,'Link do kit copiado');
};
const saved=read('carrinho',[]);
let cart=Array.isArray(saved)?saved.filter(i=>i&&color(i.id)&&Number.isInteger(i.size)&&tamanhos[i.size]&&quantity(i.qty)===i.qty):[];
const currentItem=()=>({id:selected.id,size,qty:quantity($('qty').value)});
const sum=items=>items.reduce((s,i)=>s+i.qty,0);
const persist=()=>{
  const count=sum(cart);
  $('badge').textContent=count;
  $('cart').setAttribute('aria-label','Abrir carrinho, '+count+(count===1?' kit':' kits'));
  save('carrinho',cart);
};
persist();
const orderText=items=>[
  'Olá! Quero confirmar a disponibilidade deste pedido:',
  ...items.map(item=>item.qty+' × Kit de malas com nécessaire (3 peças) · '+color(item.id).nome+' · '+tamanhos[item.size]+' · '+money(preco*item.qty)),
  'Frete grátis',
  'Total: '+money(preco*sum(items))
].join('\n');
const renderItem=(item,i,canRemove)=>{
  const c=color(item.id);
  return '<div class="item"><img alt="Kit '+c.nome+'" src="'+imagePath(c.id)+'"><div><strong>Kit de malas com nécessaire</strong><span class="attr">'+c.nome+' · '+tamanhos[item.size]+'</span><span class="item-price">'+money(preco*item.qty)+'</span><div class="panel-row item-action"><div class="step"><button data-step="-1" data-item="'+i+'" aria-label="Diminuir quantidade de kits '+c.nome+'" '+(item.qty<=1?'disabled':'')+'>'+icon('minus')+'</button><output>'+item.qty+'</output><button data-step="1" data-item="'+i+'" aria-label="Aumentar quantidade de kits '+c.nome+'" '+(item.qty>=99?'disabled':'')+'>'+icon('plus')+'</button></div>'+(canRemove?'<button class="remove" data-remove="'+i+'" aria-label="Remover kit '+c.nome+'">'+icon('remove')+'</button>':'')+'</div></div></div>';
};
function showItems(items,mode){
  const isCart=mode==='cart', stored=mode!=='direct';
  if(!items.length){
    openPanel('Seu carrinho','<div class="empty-cart">'+icon('cart')+'<h3>Seu carrinho está vazio</h3><p>Escolha uma cor e o tamanho das malas para adicionar o kit.</p></div>','<button class="btn primary" id="return">Ver o kit</button>','cart');
    $('return').onclick=()=>{panel.close();$('colors').scrollIntoView({block:'center'})};
    return;
  }
  const fromCart=mode==='review';
  let content=items.map((item,i)=>renderItem(item,i,isCart)).join('');
  const number=String(whatsapp).replace(/\D/g,'');
  let actions='<div class="panel-row"><span>Frete</span><span class="free">Grátis</span></div><div class="panel-row total" aria-live="polite"><span>Total</span><span>'+money(preco*sum(items))+'</span></div>';
  if(isCart){
    actions+='<button class="btn primary" id="review">Continuar para o pedido</button><button class="btn soft" id="return">Continuar comprando</button>';
  }else{
    if(checkout && /^https:\/\//.test(checkout)){
      actions+='<a class="btn primary" id="pay" rel="noopener">Ir para o pagamento</a>';
      content+='<p class="order-note">Confira o valor e as opções de entrega na página de pagamento.</p>';
    }else{
      content+='<p class="order-note">'+(number?'Envie o resumo à loja para confirmar a disponibilidade e combinar o pagamento.':'Escolha o contato da loja e envie o resumo para confirmar a disponibilidade e combinar o pagamento.')+' Nenhuma cobrança foi feita.</p>';
      actions+='<a class="btn primary" id="send" target="_blank" rel="noopener noreferrer">Compartilhar pedido</a>';
    }
    actions+='<button class="btn soft" id="copyOrder">'+icon('copy')+'Copiar pedido</button>';
    if(fromCart)actions+='<button id="editCart" class="under">Voltar ao carrinho</button>';
  }
  openPanel(isCart?'Seu carrinho':'Resumo do pedido',content,actions,isCart?'cart':'');
  body.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{
    const i=+b.dataset.item;
    const before=body.scrollTop;
    items[i].qty=quantity(items[i].qty+Number(b.dataset.step));
    if(stored)persist();else setQty(items[i].qty);
    showItems(items,mode);
    body.scrollTop=before;
    const next=body.querySelector('[data-item="'+i+'"][data-step="'+b.dataset.step+'"]');
    if(next&&!next.disabled)next.focus({preventScroll:true});
  });
  body.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{
    items.splice(+b.dataset.remove,1);persist();showItems(items,mode);
  });
  if(isCart){
    $('review').onclick=()=>showItems(cart,'review');
    $('return').onclick=()=>panel.close();
  }else{
    if($('pay')){
      const url=new URL(checkout);
      url.searchParams.set('itens',items.map(i=>i.id+'-'+i.size+'x'+i.qty).join(','));
      $('pay').href=url.href;
    }
    if($('send'))$('send').href='https://wa.me/'+number+'?text='+encodeURIComponent(orderText(items));
    $('copyOrder').onclick=()=>copy(orderText(items),'Resumo do pedido copiado');
    if(fromCart)$('editCart').onclick=()=>showItems(cart,'cart');
  }
}
$('cart').onclick=()=>showItems(cart,'cart');
$('add').onclick=()=>{
  const next=currentItem();
  const match=cart.find(i=>i.size===next.size&&i.id===next.id);
  if(match && match.qty+next.qty>99){toast('Você pode adicionar até 99 kits por combinação.');return}
  if(match)match.qty=quantity(match.qty+next.qty);else cart.push(next);
  persist();setQty(1);showItems(cart,'cart');
};
$('buy').onclick=()=>showItems([currentItem()],'direct');
