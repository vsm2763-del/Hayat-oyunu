/* Başlangıç ekranı gerekli mi? Sayfa çizilmeden önce karar verilir.
   Yeni açılış: her zaman gösterilir. Aynı oturumda sayfa kendini yenilediyse (aşağı çekme, gün değişimi, profil geçişi, güncelleme)
   ya da telefon uygulamayı arka planda kapattıysa kullanıcı kaldığı yerde kalır.
   İz yalnız bu pencerede yaşar (sessionStorage, yedeği window.name); kayıtlara, yedeğe ve eşitlemeye girmez. k:1 sayfa kapandı, k:0 açık ya da arka planda. */
(function(){var H=document.documentElement,d=null,g;
try{d=JSON.parse(sessionStorage.getItem('hayat-oturum')||'null')}catch(e){}
try{if(!d&&window.name.indexOf('hayat-oturum:')===0)d=JSON.parse(window.name.slice(13))}catch(e){}
g=d?Date.now()-d.t:-1;
if(!(g>=0&&g<(d.k?20e3:18e5)))H.setAttribute('data-basla','')})();
