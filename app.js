const el=id=>document.getElementById(id), cart=el('cart');
let qty=0;try{qty=Math.min(99,Math.max(0,parseInt(localStorage.getItem('pap-kits')||'0',10)||0))}catch{}
const money=n=>new Intl.NumberFormat('es-CL',{maximumFractionDigits:0}).format(n);
function save(){el('count').textContent=qty;try{localStorage.setItem('pap-kits',qty)}catch{}}
function render(){el('contents').innerHTML=qty?'<p>Kit Pateando Piedras</p><div class="qty"><button id="less" aria-label="Quitar un kit">−</button><b>'+qty+'</b><button id="more" aria-label="Agregar otro kit" '+(qty>=99?'disabled':'')+'>+</button></div><p class="total">Total al precio propuesto<br><b>$'+money(12990*qty)+' CLP</b></p><p>Simulación sin cobro ni reserva de stock.</p><button class="primary" id="finish">Finalizar simulación</button>':'<p>Tu selección está vacía.</p><button class="primary" id="browse">Ver el kit</button>'}
function show(){save();render();cart.showModal()}
el('openCart').onclick=show;el('add').onclick=()=>{qty=Math.min(99,qty+1);show()};el('closeCart').onclick=()=>cart.close();
el('contents').onclick=e=>{const id=e.target.id;if(id==='browse'){cart.close();location.hash='kit'}if(id==='less'||id==='more'){qty=Math.min(99,Math.max(0,qty+(id==='more'?1:-1)));save();render()}if(id==='finish'){const total=money(qty*12990);el('contents').innerHTML='<p><b>Simulación completada.</b></p><p>'+qty+' kit(s) · Total propuesto: $'+total+' CLP.</p><p>No se ha realizado un pedido ni un cobro.</p><button id="browse" class="primary">Volver al kit</button>';qty=0;save()}};
el('level').oninput=e=>{
 const n=Number(e.target.value);
 el('num').textContent=n;
 el('diam').textContent=n===1?'La más grande':n===12?'La más pequeña':'Diana '+n+' de 12';
 el('target').style.width=(210-(n-1)*12)+'px';
 e.target.setAttribute('aria-valuetext',el('diam').textContent);
};save();