(function(){
var item=JSON.parse(document.getElementById('post-data').textContent);
var back=document.getElementById('post-back'),btn=document.getElementById('post-copy');
var B={ru:'← Все новости',en:'← All news',uk:'← Усі новини',kk:'← Барлық жаңалықтар'};
var C={ru:'Скопировать ссылку',en:'Copy link',uk:'Скопіювати посилання',kk:'Сілтемені көшіру'};
var OK={ru:'Ссылка скопирована',en:'Link copied',uk:'Посилання скопійовано',kk:'Сілтеме көшірілді'};
function lang(){return document.documentElement.lang||'ru'}
function render(){
var L=lang();back.textContent=B[L]||B.ru;btn.textContent=C[L]||C.ru;
if(!item)return;
var T=L!=='ru'&&item.tr&&item.tr[L],box=document.getElementById('post-body');
var title=(T&&T.title)||item.title,text=(T&&T.text)||item.text;
var h=box.querySelector('h1'),p=box.querySelector('.nb-text'),d=box.querySelector('time');
h.textContent=title||(text||'').slice(0,70);
if(p)p.textContent=text;
if(d){var lg={ru:'ru-RU',en:'en-GB',uk:'uk-UA',kk:'kk-KZ'}[L]||'ru-RU';d.textContent=new Date(item.date).toLocaleDateString(lg,{day:'numeric',month:'long',year:'numeric'})}
document.title=h.textContent+(L==='en'?' - NII':' - НИИ');
}
if(item&&navigator.clipboard){
btn.hidden=false;
btn.addEventListener('click',function(){navigator.clipboard.writeText(location.href).then(function(){btn.textContent=OK[lang()]||OK.ru})});
}
document.addEventListener('langchange',render);
render();
})();
