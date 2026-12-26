'use strict';
(() => {
  const $=id=>document.getElementById(id);
  const q=$('q'), chips=[...$('categories').querySelectorAll('button')], cards=[...$('jobs').children];
  let category='';
  function render(){
    const term=q.value.trim().toLocaleLowerCase('en');
    let count=0,active=0;
    for(const card of cards){
      const match=(!term||card.dataset.search.toLocaleLowerCase('en').includes(term))&&(!category||card.dataset.category===category);
      card.hidden=!match;
      if(match){count++;if(card.dataset.active==='true')active++;}
    }
    $('count').textContent=count;
    $('result').textContent=`Showing ${count} of ${cards.length} recent listings · ${active} confirmed active`;
    $('empty').hidden=count!==0;
    $('clear').hidden=!(term||category);
    for(const chip of chips) chip.setAttribute('aria-pressed',String(chip.dataset.category===category));
  }
  q.addEventListener('input',render);
  for(const chip of chips) chip.addEventListener('click',()=>{category=chip.dataset.category;render();});
  $('clear').addEventListener('click',()=>{q.value='';category='';render();q.focus();});
  $('filters').hidden=false;
  render();
})();
