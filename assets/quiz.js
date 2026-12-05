// Uso: <div class="quiz" data-correct="1" data-why="explicación"> con <button> hijos; data-correct es el índice (base 0).
document.querySelectorAll('.quiz').forEach(q=>{
  const fb=document.createElement('p');fb.className='fb';q.append(fb);
  q.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{
    const ok=i==q.dataset.correct;b.className=ok?'ok':'bad';
    fb.textContent=ok?'✓ '+q.dataset.why:'✗ Inténtalo de nuevo (intenta recordar, no adivinar).';
  });
});
