document.addEventListener('DOMContentLoaded', function(){
  const current = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.tab-item').forEach(function(el){
    const target = el.getAttribute('data-page');
    if(target === current){
      el.classList.add('active');
    }
  });
});
