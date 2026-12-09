/* Общее меню состояний для прототипов.
   StateMenu.mount({
     get: function(){ return {
       groups:[{label:'Состояние', items:[{id,label,active}], onSelect:function(id){}}],
       note:'текст под чипами (необязательно)',
       extra:HTMLElement // доп. элементы управления (необязательно)
     } }
   }) → { update() } — перерисовать после смены состояния. */
(function(){
  function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}
  var mq=window.matchMedia('(max-width:760px)');
  window.StateMenu={mount:function(opts){
    var root=el('div','stm'),panel=el('div','sm-panel'),btn=el('button','sm-toggle','Меню');
    panel.id='sm-panel';btn.type='button';btn.setAttribute('aria-controls','sm-panel');btn.setAttribute('aria-expanded','false');
    root.appendChild(panel);root.appendChild(btn);document.body.appendChild(root);
    function setOpen(o){root.classList.toggle('open',o);btn.setAttribute('aria-expanded',String(o))}
    btn.addEventListener('click',function(){setOpen(!root.classList.contains('open'))});
    document.addEventListener('click',function(e){if(mq.matches&&!root.contains(e.target))setOpen(false)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&root.classList.contains('open')){setOpen(false);btn.focus()}});
    mq.addEventListener&&mq.addEventListener('change',function(){setOpen(false)});
    function render(){
      var c=opts.get();
      panel.textContent='';
      c.groups.forEach(function(g){
        var box=el('div','sm-group');
        if(g.label)box.appendChild(el('p','sm-label',g.label));
        var chips=el('div','sm-chips');
        g.items.forEach(function(it){
          var b=el('button','sm-chip'+(it.active?' on':''),it.label);b.type='button';b.setAttribute('aria-pressed',String(!!it.active));
          b.addEventListener('click',function(){g.onSelect(it.id);render();if(mq.matches)setOpen(false)});
          chips.appendChild(b);
        });
        box.appendChild(chips);panel.appendChild(box);
      });
      if(c.note)panel.appendChild(el('p','sm-note',c.note));
      if(c.extra){c.extra.classList.add('sm-extra');panel.appendChild(c.extra)}
    }
    render();
    return {update:render};
  }};
})();
