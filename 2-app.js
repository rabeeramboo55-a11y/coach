const {goals,places,levels,plans,goalNote,calorieAdjust,activity,sexes,videoTopics,bodyParts,nutritionTopics,supplements,lossTips,myths,safety,meals,questions}=D;
const S={goal:'loss',place:'home',level:'beginner',sex:'m',act:'1.375',age:28,height:172,weight:80,part:'chest',open:null};
const e=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const yt=q=>'https://www.youtube.com/results?search_query='+encodeURIComponent(q);
const choice=(k,opts)=>`<div class="choices">${opts.map(o=>`<button class="c ${S[k]===o.value?'sel':''}" data-k="${k}" data-v="${e(o.value)}">${e(o.label)}</button>`).join('')}</div>`;
const rows=(a,num)=>a.map((m,i)=>`<div class="row"><b>${num?(i+1)+'. ':''}${e(m.name)}</b><span>${e(m.detail)}</span></div>`).join('');
const slider=(k,label,min,max,unit)=>`<label class="s"><span class="lbl">${label}: ${S[k]} ${unit}</span><input type="range" min="${min}" max="${max}" value="${S[k]}" data-s="${k}"></label>`;
function render(){
 const y=scrollY,low=Math.round(S.weight*1.6),high=Math.round(S.weight*2.2);
 const plan=plans[S.place][S.level];
 const bmr=10*S.weight+6.25*S.height-5*S.age+(S.sex==='m'?5:-161),tdee=Math.round(bmr*Number(S.act)),target=tdee+calorieAdjust[S.goal],bmi=S.weight/((S.height/100)**2);
 const bp=bodyParts.find(b=>b.id===S.part)||bodyParts[0];
 document.getElementById('app').innerHTML=`
 <h1>مدربك الشخصي لكمال الأجسام والتخسيس</h1><p class="fact">للمبتدئ والمحترف، في البيت أو الجيم</p>
 <p class="intro">تمارين وتخسيس وأكل وفيديوهات ومعلومات عن كل عضلة في جسمك ومساعد بيرد على الأسئلة. اختار هدفك ومكانك ومستواك وشوف الخطة.</p>
 <img class="hero" src="hero.jpg" alt="بار حديد عليه أوزان وسط دخان برتقالي وأزرق"><p class="mute">صورة تعبيرية مولدة بالذكاء الاصطناعي.</p>
 <div class="badges"><span>تخسيس</span><span>تمارين</span><span>بيت وجيم</span><span>أكل</span><span>فيديوهات</span><span>معلومات</span><span>مساعد ذكي</span></div>
 <section><div class="lbl">١. ابدأ من هنا</div><h2>هدفك ومكانك ومستواك</h2>
  <div class="lbl">الهدف</div>${choice('goal',goals)}<div class="lbl">هتتمرن فين</div>${choice('place',places)}<div class="lbl">المستوى</div>${choice('level',levels)}<p>${e(goalNote[S.goal])}</p></section>
 <section><div class="lbl">٢. التمارين</div><h2>${S.place==='home'?'جدول الأسبوع في البيت':'جدول الأسبوع في الجيم'}</h2>
  ${plan.map((d,i)=>`<div class="row"><b>${i+1}. ${e(d.day)}: ${e(d.focus)}</b><span>${e(d.moves)}</span></div>`).join('')}<p class="mute">جدول عام للشرح، مش خطة مخصصة لحالتك.</p></section>
 <section><div class="lbl">٣. فيديوهات</div><h2>شوف التمرين بالفيديو</h2><p>كل زرار بيفتحلك بحث على يوتيوب بالموضوع ده. اختار الفيديو اللي يناسبك.</p>
  <div class="vids">${videoTopics.map(v=>`<a class="c" target="_blank" rel="noopener" href="${yt(v.q)}">${v.number}. ${e(v.name)}</a>`).join('')}</div><p class="mute">الفيديوهات بتتجاب من يوتيوب مش من التطبيق، ومحتواها مسؤولية أصحابها.</p></section>
 <section><div class="lbl">٤. السعرات والأكل</div><h2>احسب احتياجك</h2>
  <div class="lbl">النوع</div>${choice('sex',sexes)}<div class="lbl">النشاط اليومي</div>${choice('act',activity)}
  ${slider('age','سنك',14,70,'سنة')}${slider('height','طولك بالسنتي',140,210,'سم')}${slider('weight','وزنك بالكيلو',40,150,'كيلو')}
  <div class="facts"><div><small>سعراتك للثبات</small>حوالي ${tdee} سعر</div><div><small>سعراتك لهدفك</small>حوالي ${target} سعر</div><div><small>البروتين في اليوم</small>من ${low} لـ ${high} جرام</div><div><small>مؤشر كتلة الجسم</small>${bmi.toFixed(1)}</div></div>
  <p class="mute">تقدير بمعادلة ميفلين سانت جور. هو رقم تبدأ بيه وتعدله بعد أسبوعين، مش بديل لنصيحة دكتور تغذية.</p>${rows(meals)}</section>
 <section><div class="lbl">٥. التخسيس</div><h2>تخسيس في البيت</h2>${rows(lossTips,1)}</section>
 <section><div class="lbl">٦. معلومات الجسم</div><h2>اعرف كل عضلة</h2>${choice('part',bodyParts.map(b=>({value:b.id,label:b.label})))}
  <div class="facts"><div><small>العضلات</small>${e(bp.muscles)}</div><div><small>تمارين</small>${e(bp.moves)}</div></div><ul>${bp.tips.map(t=>`<li>${e(t)}</li>`).join('')}</ul></section>
 <section><div class="lbl">٧. التغذية</div><h2>الأكل من الألف للياء</h2>${rows(nutritionTopics)}</section>
 <section><div class="lbl">٨. المكملات</div><h2>المكملات الغذائية</h2>${rows(supplements)}</section>
 <section><div class="lbl">٩. أكاذيب شائعة</div><h2>صح ولا غلط</h2>${rows(myths)}</section>
 <section><div class="lbl">١٠. الأمان</div><h2>قبل ما تبدأ</h2><div class="warn"><b>مهم</b><br>المعلومات هنا عامة. لو عندك مرض أو إصابة أو بتاخد علاج، كلم دكتور الأول.</div><ol>${safety.map(t=>`<li>${e(t)}</li>`).join('')}</ol></section>
 <section><div class="lbl">١١. المساعد</div><h2>اسأل المدرب</h2><div class="warn"><b>تجربة شكل بس</b><br>الردود دي مكتوبة مسبقًا. المساعد الذكي الحقيقي لسه ماتربطش.</div>
  ${questions.map((q,i)=>`<button class="q ${S.open===i?'sel':''}" data-q="${i}">${e(q.q)}</button>${S.open===i?`<p class="ans">${e(q.a)}</p>`:''}`).join('')}</section>
 <p class="end">نموذج أولي للتجربة. المعلومات عامة وليست نصيحة طبية.</p>`;
 scrollTo(0,y);
}
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-k],[data-q]');if(!b)return;
 if(b.dataset.k){S[b.dataset.k]=b.dataset.v}else{const i=+b.dataset.q;S.open=S.open===i?null:i}render()});
document.addEventListener('change',ev=>{const t=ev.target;if(t.dataset.s){S[t.dataset.s]=+t.value;render()}});
render();
// install UX
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
let dp;const bar=document.getElementById('install'),ios=document.getElementById('ios');
addEventListener('beforeinstallprompt',ev=>{ev.preventDefault();dp=ev;if(!standalone&&!sessionStorage.dis)bar.hidden=false});
document.getElementById('ib').onclick=async()=>{bar.hidden=true;if(dp){dp.prompt();dp=null}};
document.getElementById('ic').onclick=()=>{bar.hidden=true;sessionStorage.dis=1};
document.getElementById('ic2').onclick=()=>{ios.hidden=true;sessionStorage.dis=1};
if(/iphone|ipad/i.test(navigator.userAgent)&&!standalone&&!sessionStorage.dis)ios.hidden=false;
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js'));
