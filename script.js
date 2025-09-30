// Remove misplaced CSS and unmatched bracket
// If you need to set --size, do it via JS or in your CSS file.


// animación principal
function frame(){
if(!dragging){
rotY += autoSpeed + velocityX*0.95; // inercia + auto rot
velocityX *= 0.95; velocityY *= 0.95;
}
apply();
requestAnimationFrame(frame);
}
requestAnimationFrame(frame);


// pointer (mouse/touch) events
function onDown(e){
dragging = true; lastX = e.clientX; lastY = e.clientY; velocityX = 0; velocityY = 0; e.preventDefault();
}
function onMove(e){
if(!dragging) return;
const dx = e.clientX - lastX;
const dy = e.clientY - lastY;
rotY += dx * 0.3;
rotX += dy * 0.12;
rotX = Math.max(-60, Math.min(60, rotX));
velocityX = dx * 0.08; velocityY = dy * 0.02;
lastX = e.clientX; lastY = e.clientY;
}
function onUp(e){ dragging = false; }


stage.addEventListener('pointerdown', onDown);
window.addEventListener('pointermove', onMove);
window.addEventListener('pointerup', onUp);


// zoom con rueda
window.addEventListener('wheel', (ev)=>{
ev.preventDefault();
const diff = -ev.deltaY * 0.0015;
zoom = Math.max(0.6, Math.min(1.6, zoom + diff));
stage.style.width = `calc(var(--size) * ${zoom})`;
stage.style.height = `calc(var(--size) * ${zoom})`;
}, {passive:false});


// doble click para reiniciar
stage.addEventListener('dblclick', ()=>{
rotY = 0; rotX = -12; zoom = 1; stage.style.width = '' ; stage.style.height = '';
});


// disminuye autoSpeed cuando el usuario interactúa
stage.addEventListener('pointerdown', ()=> autoSpeed = 0.0);
stage.addEventListener('pointerup', ()=> autoSpeed = 0.03);


// toque ligero para pausa/continuar (opcional)
document.addEventListener('visibilitychange', ()=>{ if(document.hidden) autoSpeed = 0; else autoSpeed = 0.03 });


// mejora visual: pequeñas variaciones en nubes según rotación
const clouds = document.getElementById('clouds');
function syncClouds(){
// mueve las nubes en sentido contrario a la rotación del planeta (sutil)
clouds.style.transform = `translateZ(6px) rotateY(${ -rotY * 0.6 }deg) scale(1.02)`;
requestAnimationFrame(syncClouds);
}
requestAnimationFrame(syncClouds);


// Remove unmatched closure and HTML tags
// If you use an IIFE, make sure to open it at the top of your JS file.