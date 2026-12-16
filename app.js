'use strict';
const STORE='mydesk-data-v1';
const DAYS=['日','月','火','水','木','金','土'];
const nav=[['home','⌂','ホーム'],['tasks','☑','タスク'],['weekly','▦','週間'],['favorites','↗','リンク'],['more','☷','その他']];

/* Consistent inline outline icons. No image dependencies or emoji icon fonts. */
const navIconPaths={
 home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
 tasks:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="m8 12 3 3 5-6"/>',
 weekly:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
 favorites:'<path d="M5 4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v18l-7-5-7 5z"/>',
 more:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 news:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h6v5H7zM16 8h2M16 12h2M7 16h11"/>',
 writer:'<path d="m13 6 5 5M3 21l4.5-1 12-12a2.12 2.12 0 0 0-3-3l-12 12L3 21z"/>',
 gallery:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
 pokemon:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M3 12h7M14 12h7"/>',
 damage:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/>',
 logs:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',
 ideas:'<path d="M9 18h6M10 22h4M9 14a6 6 0 1 1 6 0c-.7.7-1 1.5-1 2H10c0-.5-.3-1.3-1-2z"/>',
 apps:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>'
};
function navIcon(id){
 return '<svg class="ui-icon" viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(navIconPaths[id]||navIconPaths.more)+'</svg>';
}
const categories=['制作・開発','学校・連絡','デザイン','素材・音楽','学習','趣味','その他'];
const defaultChecks=[['制作','今週の制作目標を確認'],['制作','ゲームを少しでも制作する'],['制作','動作テスト・バグ確認'],['制作','作業内容を記録する'],['学習','新しく学んだことを整理'],['学習','作品や参考資料を調べる'],['学校','課題・提出期限を確認'],['学校','Teamsの連絡を確認'],['整理','制作ファイルをバックアップ'],['整理','未完了タスクを見直す'],['週報','今週の成果をまとめる'],['週報','Teamsの週報を提出する']];
function fresh(){return {taskGroups:[],taskEvents:[],tasks:[{id:uid(),title:'エフェクト・UIの調整',category:'ゲーム制作',priority:'中',status:'完了',due:'',finished:'2026-11-08',created:'2026-11-02'},{id:uid(),title:'3Dモデルの用意',category:'ゲーム制作',priority:'高',status:'未着手',due:'',finished:'',created:'2026-11-02'},{id:uid(),title:'シーン管理',category:'ゲーム制作',priority:'中',status:'未着手',due:'',finished:'',created:'2026-11-02'},{id:uid(),title:'音実装',category:'ゲーム制作',priority:'中',status:'未着手',due:'',finished:'',created:'2026-11-02'}],checks:defaultChecks.map(([cat,title])=>({id:uid(),cat,title})),weekDone:{},favorites:[{id:uid(),name:'Microsoft Teams',url:'https://teams.microsoft.com/',category:'学校・連絡',pin:true},{id:uid(),name:'GitHub',url:'https://github.com/',category:'制作・開発',pin:true},{id:uid(),name:'OneDrive',url:'https://onedrive.live.com/',category:'学校・連絡',pin:true},{id:uid(),name:'Canva',url:'https://www.canva.com/',category:'デザイン',pin:true},{id:uid(),name:'Microsoft To Do',url:'https://to-do.office.com/tasks/',category:'学校・連絡',pin:false}],logs:[{id:uid(),date:'2026-11-08',type:'対応',title:'エフェクト・UIの調整',detail:'画面演出とUIを調整した'},{id:uid(),date:'2026-11-08',type:'できなかった',title:'3Dモデルの用意',detail:''},{id:uid(),date:'2026-11-08',type:'できなかった',title:'シーン管理',detail:''},{id:uid(),date:'2026-11-08',type:'できなかった',title:'音実装',detail:''},{id:uid(),date:'2026-11-08',type:'その他',title:'ゲームフリークのCGの話が面白かった',detail:''}],ideas:[]};}
function uid(){return 'id'+Date.now().toString(36)+Math.random().toString(36).slice(2,8)}
function load(){try{const v=JSON.parse(localStorage.getItem(STORE));return v&&Array.isArray(v.tasks)&&Array.isArray(v.favorites)?v:fresh()}catch{return fresh()}}
let state=load(),page='home',filter='',weeklyShift=0,reportShift=0,taskGroupFilter='all',taskWeekShift=0,taskViewAll=false,taskSelectMode=false,selectedTaskIds=new Set();
function save(){try{localStorage.setItem(STORE,JSON.stringify(state));markSyncDirty()}catch{toast('保存できませんでした。ブラウザの空き容量をご確認ください。')}}
if(!localStorage.getItem(STORE))save();
function esc(t){return String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function todayISO(){const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`}
function pad(n){return String(n).padStart(2,'0')}
function offsetDay(iso,days){const d=new Date(iso+'T12:00:00');d.setDate(d.getDate()+days);return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`}
function monday(iso=todayISO()){const d=new Date(iso+'T12:00:00');return offsetDay(iso,-(d.getDay()+6)%7)}
function weekId(shift=0){return offsetDay(monday(),shift*7)}
function dateLabel(iso){if(!iso)return '期限なし';const d=new Date(iso+'T12:00:00');return `${d.getMonth()+1}/${d.getDate()}`}
function weekLabel(start){return `${dateLabel(start)} 〜 ${dateLabel(offsetDay(start,6))}`}
// Weekly report activity history. Kept inside the existing state object for cloud sync and backups.
function taskEvents(){return Array.isArray(state.taskEvents)?state.taskEvents:(state.taskEvents=[])}
function recordTaskEvent(task,type,date=todayISO()){
  taskEvents().push({id:uid(),taskId:task.id,date,type,title:task.title,category:task.category||'その他',status:task.status,stamp:new Date().toISOString()});
}
function preserveTaskHistory(task){
  const entries=taskEvents();
  if(task.created&&!entries.some(e=>e.taskId===task.id&&e.type==='created'))recordTaskEvent(task,'created',task.created);
  if(task.finished&&!entries.some(e=>e.taskId===task.id&&e.type==='completed'))recordTaskEvent(task,'completed',task.finished);
}
function setTaskStatus(task,nextStatus){
  if(task.status===nextStatus)return;
  preserveTaskHistory(task);
  const previous=task.status;
  task.status=nextStatus;
  if(nextStatus==='完了'){task.finished=todayISO();recordTaskEvent(task,'completed')}
  else{task.finished='';recordTaskEvent(task,previous==='完了'?'reopened':'status')}
}
function taskActivityForWeek(start,end){
  const entries=Array.isArray(state.taskEvents)?state.taskEvents.slice():[];
  // Older data saved before this feature had only created/finished dates.
  for(const task of state.tasks){
    if(task.created&&!entries.some(e=>e.taskId===task.id&&e.type==='created'))entries.push({taskId:task.id,date:task.created,type:'created',title:task.title,category:task.category,stamp:task.created+'T00:00:00'});
    if(task.finished&&!entries.some(e=>e.taskId===task.id&&e.type==='completed'))entries.push({taskId:task.id,date:task.finished,type:'completed',title:task.title,category:task.category,stamp:task.finished+'T00:00:00'});
  }
  const ordered=entries.filter(e=>typeof e.date==='string'&&e.date<=end).sort((a,b)=>a.date.localeCompare(b.date)||(a.stamp||'').localeCompare(b.stamp||''));
  const added=ordered.filter(e=>e.type==='created'&&e.date>=start);
  const lastCompletion=new Map();
  for(const e of ordered){
    if(e.type==='completed')lastCompletion.set(e.taskId,e);
    if(e.type==='reopened')lastCompletion.delete(e.taskId);
  }
  const completed=[...lastCompletion.values()].filter(e=>e.date>=start);
  return {added,completed};
}
const doneCount=()=>state.tasks.filter(t=>t.status==='完了').length;
const rate=()=>state.tasks.length?Math.round(doneCount()/state.tasks.length*100):0;
function setPage(p){page=p;filter='';taskSelectMode=false;selectedTaskIds.clear();render();window.scrollTo(0,0);if(p==='gallery')galleryLoad()}
function toast(text){let t=document.getElementById('toast');t.textContent=text;t.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove('show'),2600)}
function button(text,fn,cls='btn primary'){return `<button class="${cls}" data-act="${fn}">${text}</button>`}
function titlebar(text,act,actLabel){return `<div class="panelhead"><h2>${text}</h2>${act?`<button class="linkbtn" data-act="${act}">${actLabel||'すべて見る'} →</button>`:''}</div>`}
// Optional task folders (game / project). Older tasks without groupId remain ungrouped.
function taskGroups(){return Array.isArray(state.taskGroups)?state.taskGroups:[]}
function knownTaskGroupId(task){
  const id=String(task.groupId||'');
  return taskGroups().some(g=>g.id===id)?id:'';
}
function taskGroupName(task){
  const id=knownTaskGroupId(task);
  return id?(taskGroups().find(g=>g.id===id)?.name||'未分類'):'未分類';
}
function groupProgress(items){return items.length?Math.round(items.filter(t=>t.status==='完了').length/items.length*100):0}
function taskGroupCard(group,items){
  const ungrouped=!group,groupId=ungrouped?'ungrouped':group.id;
  const done=items.filter(t=>t.status==='完了').length;
  const name=ungrouped?'未分類':group.name;
  const editBtns=ungrouped||taskSelectMode?'':`<button class="tiny" data-act="editTaskGroup" data-id="${esc(group.id)}">名前変更</button><button class="tiny danger" data-act="deleteTaskGroup" data-id="${esc(group.id)}">削除</button>`;
  return `<section class="panel task-group-panel">
    <div class="task-group-heading">
      <div class="task-group-label"><span class="task-group-symbol">${ungrouped?'▤':'▣'}</span><div>
        <h2>${esc(name)}</h2><small>${done} / ${items.length} 件完了 · 進捗 ${groupProgress(items)}%${ungrouped?' · どのまとまりにも所属していないタスク':''}</small>
        ${!ungrouped&&group.description?`<p class="muted task-group-description">${esc(group.description)}</p>`:''}
      </div></div>
      <div class="task-group-actions">${taskSelectMode?`<button class="tiny group-add" data-act="selectTaskGroup" data-id="${esc(groupId)}">このまとまりを選択／解除</button>`:taskViewAll||taskWeekShift===0?`<button class="tiny group-add" data-act="newTaskForGroup" data-id="${esc(groupId)}">＋ タスク追加</button>${editBtns}`:""}</div>
    </div>
    <div class="progress task-group-progress"><div style="width:${groupProgress(items)}%"></div></div>
    <div>${items.map(taskRow).join('')||'<p class="empty">タスクはまだありません。</p>'}</div>
  </section>`;
}
function taskGroupModal(id){
  const group=taskGroups().find(g=>g.id===id);
  openModal(group?'まとまりを編集':'新しいまとまりを作成',
    formField('まとまり名（ゲーム・作品名など）','name','text',group?.name||'','required maxlength="80"')
    +formField('説明（任意）','description','textarea',group?.description||'','maxlength="300"'),
    v=>{
      const name=v.name.trim();
      if(!name)return toast('まとまり名を入力してください');
      if(taskGroups().some(g=>g.id!==id&&g.name.trim().toLowerCase()===name.toLowerCase()))return toast('同じ名前のまとまりがすでにあります');
      if(group)Object.assign(group,{name,description:v.description.trim()});
      else{
        if(!Array.isArray(state.taskGroups))state.taskGroups=[];
        const newGroup={id:uid(),name,description:v.description.trim()};
        state.taskGroups.push(newGroup);
        taskGroupFilter='all';
      }
      return true;
    });
}
function deleteTaskGroup(id){
  const group=taskGroups().find(g=>g.id===id);
  if(!group)return;
  const n=state.tasks.filter(t=>t.groupId===id).length;
  if(!confirm(`「${group.name}」を削除しますか？\n所属タスク${n}件は「未分類」に移動します。タスク自体は削除されません。`))return;
  state.tasks.forEach(t=>{if(t.groupId===id)t.groupId=''});
  state.taskGroups=taskGroups().filter(g=>g.id!==id);
  taskGroupFilter='all';save();render();
  toast('まとまりを削除しました（タスクは残っています）');
}
// Weekly task snapshots: finished tasks appear in their completion week, not in subsequent weeks.
// Past weeks show reconstructed status from saved taskEvents without mutating the live task.
function taskStatusAsOf(task,end){
  const relevant=(Array.isArray(state.taskEvents)?state.taskEvents:[])
    .filter(e=>e.taskId===task.id&&typeof e.date==='string'&&e.date<=end)
    .sort((a,b)=>a.date.localeCompare(b.date)||(a.stamp||'').localeCompare(b.stamp||''));
  let status='未着手',finished='';
  for(const e of relevant){
    if(e.type==='completed'){status='完了';finished=e.date;}
    else if(e.type==='reopened'){status='未着手';finished='';}
    else if(e.type==='status'&&e.status){status=e.status;if(status!=='完了')finished='';}
  }
  // Legacy tasks may have finished dates without any events.
  if(!relevant.some(e=>e.type==='completed'||e.type==='reopened'||e.type==='status')){
    if(task.finished&&task.finished<=end){status='完了';finished=task.finished;}
    else if(!task.created&&!task.finished){status=task.status||'未着手';}
  }
  return {...task,status,finished};
}
function tasksForWeek(start){
  const end=offsetDay(start,6);
  const current=start>=weekId(); // Future-week previews retain today's in-progress state.
  return state.tasks.filter(t=>!t.created||t.created<=end)
    .map(t=>current?{...t}:taskStatusAsOf(t,end));
}
function visibleTaskIds(){
  return [...document.querySelectorAll('[data-selecttask]')].map(el=>el.dataset.selecttask);
}
function toggleTaskSelection(){
  if(!taskViewAll&&taskWeekShift!==0)return;
  taskSelectMode=!taskSelectMode;selectedTaskIds.clear();render();
}
function toggleSelectedTask(id,checked){
  if(checked)selectedTaskIds.add(id);else selectedTaskIds.delete(id);
  render();
}
function selectVisibleTasks(){
  for(const id of visibleTaskIds())selectedTaskIds.add(id);
  render();
}
function clearSelectedTasks(){selectedTaskIds.clear();render();}
function selectTaskGroup(id){
  if(!taskSelectMode)return;
  const ids=visibleTaskIds();
  const related=state.tasks.filter(t=>ids.includes(t.id)&&(id==='ungrouped'?!knownTaskGroupId(t):knownTaskGroupId(t)===id)).map(t=>t.id);
  if(related.every(i=>selectedTaskIds.has(i)))related.forEach(i=>selectedTaskIds.delete(i));
  else related.forEach(i=>selectedTaskIds.add(i));
  render();
}
function deleteSelectedTasks(){
  const ids=[...selectedTaskIds].filter(id=>state.tasks.some(t=>t.id===id));
  if(!ids.length)return toast('削除するタスクを選択してください');
  const label=ids.length<=5?'\n'+state.tasks.filter(t=>ids.includes(t.id)).map(t=>'・'+t.title).join('\n'):'';
  if(!confirm(ids.length+'件のタスクを完全に削除しますか？'+label+'\nこの操作は元に戻せません。必要なら先にバックアップしてください。'))return;
  const chosen=new Set(ids);
  state.tasks=state.tasks.filter(t=>!chosen.has(t.id));
  // Deleting a task also deletes its stored task events; unrelated work logs stay untouched.
  if(Array.isArray(state.taskEvents))state.taskEvents=state.taskEvents.filter(e=>!chosen.has(e.taskId));
  selectedTaskIds.clear();taskSelectMode=false;save();render();toast(ids.length+'件のタスクを削除しました');
}
function taskWeekNav(){
  return `<section class="panel task-week-nav">
    <div class="weeknav"><button data-act="prevTaskWeek" type="button">← 前週</button><strong>${weekLabel(weekId(taskWeekShift))}</strong><button data-act="nextTaskWeek" type="button">次週 →</button><button data-act="currentTaskWeek" type="button">今週</button></div>
    <div class="task-week-controls"><span class="muted">${taskViewAll?'全件管理：完了履歴も含むすべてのタスク':taskWeekShift===0?'完了タスクも一覧と累計進捗に残ります':'選択した週の履歴・予定（閲覧のみ）'}</span>
    <button class="btn ghost" data-act="toggleTaskAll" type="button">${taskViewAll?'週ごとの表示へ戻る':'全件表示・完了履歴'}</button></div>
  </section>`;
}
function batchSelectToolbar(){
  const editing=taskViewAll||taskWeekShift===0;
  if(!editing)return '';
  if(!taskSelectMode)return '<div class="task-select-toolbar"><button class="btn ghost" data-act="toggleTaskSelect">☐ 複数選択・一括削除</button><small>削除するタスクをチェックしてからまとめて削除できます</small></div>';
  return `<div class="task-select-toolbar active"><strong>${selectedTaskIds.size}件選択中</strong>
  <button class="btn ghost" data-act="selectVisibleTasks">表示中をすべて選択</button>
  <button class="btn ghost" data-act="clearSelectedTasks">選択解除</button>
  <button class="btn task-bulk-delete" data-act="deleteSelectedTasks" ${selectedTaskIds.size?'':'disabled'}>選択した${selectedTaskIds.size}件を削除</button>
  <button class="btn light" data-act="toggleTaskSelect">キャンセル</button></div>`;
}
function taskRow(t){
  const readonly=page==='tasks'&&!taskViewAll&&taskWeekShift!==0;
  const selectable=page==='tasks'&&taskSelectMode;
  const selected=selectedTaskIds.has(t.id);
  const leading=selectable?`<label class="task-select-option"><input type="checkbox" data-selecttask="${esc(t.id)}" ${selected?'checked':''} aria-label="${esc(t.title)}を削除対象として選択"><span>選択</span></label>`
    :`<input type="checkbox" class="tick" data-checktask="${esc(t.id)}" ${t.status==='完了'?'checked':''} ${readonly?'disabled':''} aria-label="${esc(t.title)}を完了にする">`;
  return `<div class="taskrow ${selectable?'task-row-selectable':''} ${selected?'task-row-selected':''}">
    ${leading}<div><strong class="${t.status==='完了'?'done':''}">${esc(t.title)}</strong>
    <small>${esc(t.category||'その他')} · ${esc(t.status)} · ${t.due?'期限 '+dateLabel(t.due):'期限なし'}${knownTaskGroupId(t)?' · '+esc(taskGroupName(t)):''}${t.notes?' · 詳細は「編集」から確認':''}</small>
    </div><span class="chip ${t.priority==='高'?'high':t.priority==='中'?'medium':'low'}">${esc(t.priority)}</span>
    ${readonly||selectable?'':`<div class="actions"><button class="tiny" data-act="editTask" data-id="${esc(t.id)}">編集</button><button class="tiny danger" data-act="deleteTask" data-id="${esc(t.id)}">削除</button></div>`}
  </div>`;
}
function favLink(f){return `<a class="favtile" target="_blank" rel="noopener noreferrer" href="${esc(f.url)}"><span class="favicon">${esc(f.name.slice(0,1))}</span><span>${esc(f.name)}<small>${esc(f.category)}</small></span></a>`}
function home(){let open=state.tasks.filter(t=>t.status!=='完了');const wk=weekId(),n=state.checks.filter(c=>state.weekDone[wk]?.[c.id]).length,pinned=state.favorites.filter(f=>f.pin);return `<section class="welcome">
  <div class="welcome-copy">
    <span class="welcome-day"><span class="welcome-sparkle">✦</span> MYDESK · MY ADVENTURE</span>
    <h2>今日も、ひとつずつ。</h2>
    <p>つくりたいものを、すこしずつ形に。</p>
    <button class="btn primary" data-act="newTask">＋ タスクを追加</button>
  </div>
  <div class="welcome-quest">
    <div class="quest-card-top"><span class="quest-tag">NEXT QUEST</span><span class="quest-mini-star">✦</span></div>
    <span class="quest-caption">つぎに進めたいこと</span>
    <strong class="quest-title">${esc(open[0]?.title||'新しいタスクを決めよう')}</strong>
    <div class="quest-bottom"><span>進捗 ${rate()}%</span><span>${doneCount()} / ${state.tasks.length} 完了</span></div>
  </div>
</section><div class="stats"><div class="stat"><span class="label">作業の進みぐあい</span><strong>${rate()}%</strong><small>${doneCount()} / ${state.tasks.length} 件完了</small></div><div class="stat"><span class="label">これからのタスク</span><strong>${open.length}<small> 件</small></strong><small>対応が必要なタスク</small></div><div class="stat"><span class="label">今週のチェック</span><strong>${n}<small> / ${state.checks.length}</small></strong><small>${state.checks.length?Math.round(n/state.checks.length*100):0}% 達成</small></div></div>${newsHomeCard()}${writerQuickCard()}<div class="quick-feature-row"><button class="btn ghost" data-act="gotoGallery">${navIcon("gallery")}画像共有</button><button class="btn ghost" data-act="gotoPokemon">${navIcon("pokemon")}ポケモン検索</button><button class="btn ghost" data-act="gotoDamage">${navIcon("damage")}ダメージ計算</button></div><div class="layout2"><div><section class="panel">${titlebar('今やること','gotoTasks')}<div class="progress"><div style="width:${rate()}%"></div></div>${open.slice(0,5).map(taskRow).join('')||'<div class="empty">すべて完了！ 新しいタスクを追加できます。</div>'}</section><section class="panel">${titlebar('クイックアクセス','gotoFav','リンクを管理')}<div class="mini-grid">${pinned.slice(0,6).map(favLink).join('')||'<p class="muted">お気に入りを固定するとここに表示されます。</p>'}</div></section></div><div><section class="panel">${titlebar('今週のチェック','gotoWeekly')}<p class="muted">${weekLabel(wk)} · ${n}/${state.checks.length} 完了</p><div class="progress"><div style="width:${state.checks.length?n/state.checks.length*100:0}%"></div></div>${state.checks.slice(0,6).map(c=>checkRow(c,wk)).join('')}</section><section class="panel">${titlebar('今日のひらめき','gotoIdeas','アイデアBOXへ')}<p class="muted">制作中のアイデアや、気になったことをメモ。</p>${button('＋ アイデアをメモ','newIdea','btn ghost')}</section></div></div>`}
function tasks(){
  const groups=taskGroups();
  if(taskGroupFilter!=='all'&&taskGroupFilter!=='ungrouped'&&!groups.some(g=>g.id===taskGroupFilter))taskGroupFilter='all';
  const week=weekId(taskWeekShift);
  const available=taskViewAll?state.tasks:tasksForWeek(week);
  const matching=available.filter(t=>!filter||t.title.toLowerCase().includes(filter)||String(t.category||'').toLowerCase().includes(filter)||taskGroupName(t).toLowerCase().includes(filter));
  const ungrouped=matching.filter(t=>!knownTaskGroupId(t));
  const selected=groups.map(g=>({group:g,items:matching.filter(t=>knownTaskGroupId(t)===g.id)}));
  const cards=selected.filter(g=>taskGroupFilter==='all'||taskGroupFilter===g.group.id)
    .concat(taskGroupFilter==='all'||taskGroupFilter==='ungrouped'?[{group:null,items:ungrouped}]:[]);
  const groupChips=[
    ['all','すべて',available.length],
    ...groups.map(g=>[g.id,g.name,available.filter(t=>knownTaskGroupId(t)===g.id).length]),
    ['ungrouped','未分類',available.filter(t=>!knownTaskGroupId(t)).length]
  ].map(([id,label,count])=>`<button class="task-group-chip ${taskGroupFilter===id?'selected':''}" data-act="filterTaskGroup" data-id="${esc(id)}" title="${esc(label)}">${esc(label)} <span>${count}</span></button>`).join('');
  const complete=available.filter(t=>t.status==='完了').length;
  const progress=available.length?Math.round(complete/available.length*100):0;
  const readonly=!taskViewAll&&taskWeekShift!==0;
  const header=`<div class="section-tools"><input id="searchTasks" class="input search grow" placeholder="タスク・作品名で検索…" value="${esc(filter)}">${readonly?'':button('＋ 新しいタスク','newTask')}${button('タスクを一括追加','importTaskBatch','btn ghost')}<input id="taskBatchFile" type="file" accept=".json,application/json" hidden>${button('＋ まとまりを作成','newTaskGroup','btn ghost')}${button('Teams週報を確認','gotoLogs','btn ghost')}</div>
    ${taskWeekNav()}
    <div class="stats"><div class="stat"><span class="label">${taskViewAll?'全タスク':'対象週のタスク'}</span><strong>${available.length}</strong></div><div class="stat"><span class="label">完了</span><strong>${complete}</strong></div><div class="stat"><span class="label">進捗率</span><strong>${progress}%</strong></div></div>
    ${batchSelectToolbar()}`;
  const guide=`<section class="task-group-toolbar"><p>まとまりごとにタスクを管理。完了したタスクは翌週も一覧・進捗数に残り、Teams週報には完了した週だけ表示します。</p><div class="task-group-filters">${groupChips}</div></section>`;
  if(!groups.length){
    return header+`<section class="panel">${titlebar('タスク一覧')}<div class="progress"><div style="width:${progress}%"></div></div><div id="taskList">${matching.map(taskRow).join('')||'<p class="empty">この週に表示するタスクはありません。</p>'}</div></section>`;
  }
  const visible=cards.filter(c=>!filter||c.items.length||taskGroupFilter!=='all');
  return header+guide+`<div id="taskList">${visible.map(c=>taskGroupCard(c.group,c.items)).join('')||'<section class="panel"><p class="empty">条件に合うタスクがありません。</p></section>'}</div>`;
}
function checkRow(c,w){return `<label class="checkrow"><input type="checkbox" class="tick" data-checkweek="${c.id}" ${state.weekDone[w]?.[c.id]?'checked':''}><div><strong class="${state.weekDone[w]?.[c.id]?'done':''}">${esc(c.title)}</strong><small>${esc(c.cat)}</small></div>${page==='weekly'?`<button class="tiny danger" type="button" data-act="removeCheck" data-id="${c.id}">削除</button>`:''}</label>`}
function weekly(){const w=weekId(weeklyShift),n=state.checks.filter(c=>state.weekDone[w]?.[c.id]).length,group=[...new Set(state.checks.map(c=>c.cat))];return `<div class="section-tools">${button('＋ チェック項目','newCheck')}<button class="btn ghost" data-act="resetWeek">この週を未完了に戻す</button></div><section class="panel"><div class="weeknav"><button data-act="prevWeek">←</button><strong>${weekLabel(w)}</strong><button data-act="nextWeek">→</button><button data-act="currentWeek">今週</button></div><div class="panelhead"><h2>今週の習慣・定期タスク</h2><span class="daytag">${n} / ${state.checks.length} 完了</span></div><div class="progress"><div style="width:${state.checks.length?100*n/state.checks.length:0}%"></div></div>${group.map(g=>`<div class="checkgroup"><h3>${esc(g)}</h3>${state.checks.filter(c=>c.cat===g).map(c=>checkRow(c,w)).join('')}</div>`).join('')||'<div class="empty">チェック項目を追加してみましょう。</div>'}</section><p class="muted">週の記録は毎週月曜日で区切られ、前週のチェック状態は引き継がれません。過去の記録は残ります。</p>`}
function favorites(){const fs=state.favorites.filter(f=>!filter||f.name.toLowerCase().includes(filter)||f.category.toLowerCase().includes(filter));return `<div class="section-tools"><input id="searchFav" class="input search grow" placeholder="サイト名・カテゴリで検索" value="${esc(filter)}">${button('＋ サイトを登録','newFav')}</div><section class="panel">${titlebar('固定したサイト')}<div class="mini-grid">${fs.filter(f=>f.pin).map(favLink).join('')||'<div class="empty">サイトの編集画面で「ホームに固定」を選んでください。</div>'}</div></section><section class="panel">${titlebar('サイト一覧')}<div id="favoriteList">${fs.map(f=>`<div class="favorow"><span class="favicon">${esc(f.name.slice(0,1))}</span><div><strong>${esc(f.name)} ${f.pin?'★':''}</strong><small>${esc(f.category)} · ${esc(f.url)}</small></div><div class="actions"><a class="tiny" href="${esc(f.url)}" target="_blank" rel="noopener noreferrer">開く ↗</a><button class="tiny" data-act="editFav" data-id="${f.id}">編集</button><button class="tiny danger" data-act="deleteFav" data-id="${f.id}">削除</button></div></div>`).join('')||'<p class="empty">サイトがありません。</p>'}</div></section>`}
// Completed checkboxes take priority over dated work logs for the current week.
// Older weeks are reconstructed from saved events where possible.
function reportTaskGroups(w){
  const visible=tasksForWeek(w);
  // The progress numerator includes all completed tasks as of this week.
  // Only completions dated inside the selected week appear as "this week's work".
  const end=offsetDay(w,6);
  return {
    all:visible,
    complete:visible.filter(t=>t.status==='完了'&&t.finished>=w&&t.finished<=end),
    incomplete:visible.filter(t=>t.status!=='完了')
  };
}
function reportText(w){
  const end=offsetDay(w,6),logs=state.logs.filter(l=>l.date>=w&&l.date<=end);
  const {all:allTasks,complete,incomplete}=reportTaskGroups(w);
  const done=allTasks.filter(t=>t.status==='完了').length;
  const all=allTasks.length;
  // A task's checkbox overrides conflicting old manual log categories.
  const allTaskTitles=new Set(allTasks.map(t=>t.title.trim()));
  const line=t=>'・'+t.title;
  const section=(tasks,kind)=>{
    const results=tasks.map(t=>{
      const note=logs.find(l=>l.type===kind&&l.title.trim()===t.title.trim()&&l.detail);
      return line(t)+(note?'：'+note.detail:'');
    });
    for(const l of logs.filter(l=>l.type===kind)){
      if(!allTaskTitles.has(l.title.trim()))results.push('・'+l.title+(l.detail?'：'+l.detail:''));
    }
    return results.length?results.join('\n'):'・特になし';
  };
  const other=logs.filter(l=>l.type==='その他').map(l=>'・'+l.title+(l.detail?'：'+l.detail:'')).join('\n')||'・特になし';
  return [
    '■全体進捗',
    '・完了タスク：'+done+' / '+all,
    '・進捗率：'+(all?Math.round(done/all*100):0)+'%',
    '',
    '■今週対応したタスク進捗',
    section(complete,'対応'),
    '',
    '■今週できなかったこと',
    section(incomplete,'できなかった'),
    '',
    '■その他',
    other
  ].join('\n');
}
// Same report for on-screen bold headings and the rich-text clipboard.
function reportHtml(w){
  return reportText(w).split('\n').map(line=>{
    if(!line)return '<div class="report-blank">&nbsp;</div>';
    return line.startsWith('■')
      ?'<strong class="report-heading">'+esc(line)+'</strong>'
      :'<div>'+esc(line)+'</div>';
  }).join('');
}
function reportClipboardHtml(w){
  return '<div style="font-family:Arial,sans-serif;line-height:1.6">'+
    reportText(w).split('\n').map(line=>line.startsWith('■')?'<strong>'+esc(line)+'</strong><br>':(line?esc(line):'')+'<br>').join('')+
    '</div>';
}
async function copyWeeklyReport(){
  const w=weekId(reportShift),plain=reportText(w);
  try{
    if(navigator.clipboard?.write&&typeof ClipboardItem!=='undefined'){
      const item=new ClipboardItem({
        'text/html':new Blob([reportClipboardHtml(w)],{type:'text/html'}),
        'text/plain':new Blob([plain],{type:'text/plain'})
      });
      await navigator.clipboard.write([item]);
      toast('見出しの太字付きで週報をコピーしました');
      return;
    }
  }catch(e){/* Unsupported browsers fall back to plain text. */}
  try{
    await navigator.clipboard.writeText(plain);
    toast('週報をコピーしました（文字のみ）');
  }catch{
    const el=document.createElement('textarea');
    el.value=plain;document.body.append(el);el.select();
    const ok=document.execCommand('copy');el.remove();
    toast(ok?'週報をコピーしました（文字のみ）':'コピーできませんでした');
  }
}
function logs(){const w=weekId(reportShift),rows=state.logs.filter(l=>l.date>=w&&l.date<=offsetDay(w,6)).sort((a,b)=>b.date.localeCompare(a.date));return `<div class="section-tools">${button('＋ 作業ログを追加','newLog')}</div><div class="layout2"><section class="panel"><div class="weeknav"><button data-act="prevReport">←</button><strong>${weekLabel(w)}</strong><button data-act="nextReport">→</button><button data-act="currentReport">今週</button></div>${titlebar('Teams投稿用の週報')}<div class="report" id="reportText">${reportHtml(w)}</div><div class="tools" style="margin-top:14px">${button('週報をコピー','copyReport')}<button class="btn ghost" data-act="openTeams">Teamsを開く ↗</button></div><p class="muted">チェック済みは「今週対応したタスク」、未チェックは「今週できなかったこと」に自動反映。習慣チェックは含めません。Teamsへの投稿はコピーして手動で行います。</p></section><section class="panel">${titlebar('今週の作業ログ')}${rows.map(l=>`<div class="idea-row"><div class="grow"><strong>${esc(l.title)}</strong><p>${esc(l.date)} · ${esc(l.type)}${l.detail?'\n'+esc(l.detail):''}</p></div><button class="tiny danger" data-act="deleteLog" data-id="${l.id}">削除</button></div>`).join('')||'<p class="empty">今週のログはまだありません。</p>'}</section></div>`}
function ideas(){return `<div class="section-tools">${button('＋ アイデアをメモ','newIdea')}</div><section class="panel">${titlebar('アイデアBOX')}${state.ideas.slice().reverse().map(i=>`<div class="idea-row"><div class="grow"><strong>${esc(i.title)}</strong><p>${esc(i.date)} · ${esc(i.category)}\n${esc(i.detail)}</p></div><button class="tiny danger" data-act="deleteIdea" data-id="${i.id}">削除</button></div>`).join('')||'<p class="empty">思いついたことをすぐ残しておきましょう。</p>'}</section>`}
const apps=[['T','Microsoft Teams','学校連絡・週報投稿','https://teams.microsoft.com/'],['O','OneDrive','ファイル管理・共有','https://onedrive.live.com/'],['✓','Microsoft To Do','リマインダー・予定','https://to-do.office.com/tasks/'],['G','GitHub','ソースコード管理','https://github.com/'],['C','Canva','簡単なデザイン制作','https://www.canva.com/'],['F','Figma','UIデザイン・共有','https://www.figma.com/'],['Y','YouTube','学習・作品紹介','https://www.youtube.com/'],['i','itch.io','インディーゲーム','https://itch.io/'],['F','Google Fonts','フォントを探す','https://fonts.google.com/']];
function appDirectory(){return `<section class="panel">${titlebar('おすすめのアプリ・サービス')}<div class="app-grid">${apps.map(a=>`<a class="app-link" href="${a[3]}" target="_blank" rel="noopener noreferrer"><span class="emoji">${a[0]}</span><b>${esc(a[1])} ↗</b><small>${esc(a[2])}</small></a>`).join('')}</div><p class="footerline">各サービスの利用条件・無料枠は公式サイトで確認してください。</p></section>`}
function settings(){return `${syncSettingsHtml()}<section class="panel">${titlebar('データの保存・移行')}<p class="muted">接続前はブラウザ内保存です。サーバーへのログイン・Neon接続を完了するとクラウド同期を使用できます。設定後も定期的にバックアップしてください。</p><div class="tools"><button class="btn primary" data-act="export">バックアップを書き出す</button><button class="btn ghost" data-act="import">バックアップを読み込む</button><input type="file" id="importFile" accept="application/json,.json" hidden></div></section><section class="panel">${titlebar('ホーム画面への追加')}<p>iPhone：Safariで公開URLを開き、共有メニューから「ホーム画面に追加」を選択。</p><p>Android：Chromeで公開URLを開き、メニューから「アプリをインストール」または「ホーム画面に追加」を選択。</p><p class="muted">この機能はHTTPSのサイトで動作します。ZIP内のHTMLファイルを直接開くだけではPWAとしてインストールできません。</p></section><section class="panel">${titlebar('ご注意')}<div class="note">端末のブラウザデータを消去すると保存内容が失われる可能性があります。クラウド同期には別途Render・Neonの設定が必要です。プッシュ通知、Teams自動投稿は未実装です。AI推敲には別途APIキーと利用料が必要です。</div></section>`}
function more(){return `<div class="mini-grid extra-tool-grid" style="margin-bottom:20px"><button class="btn ghost" data-act="gotoLogs">${navIcon('logs')} Teams週報・作業ログ</button><button class="btn ghost" data-act="gotoIdeas">${navIcon('ideas')} アイデアBOX</button><button class="btn ghost" data-act="gotoApps">${navIcon('apps')} 便利アプリ集</button><button class="btn ghost" data-act="gotoSettings">${navIcon('settings')} 設定・バックアップ</button><button class="btn ghost" data-act="gotoNews">${navIcon('news')} ゲームニュース</button><button class="btn ghost" data-act="gotoWriter">${navIcon('writer')} 敬語変換</button><button class="btn ghost" data-act="gotoGallery">${navIcon('gallery')} 画像共有</button><button class="btn ghost" data-act="gotoPokemon">${navIcon('pokemon')} ポケモン図鑑</button><button class="btn ghost" data-act="gotoDamage">${navIcon('damage')} ダメージ計算・履歴</button></div><section class="panel">${titlebar('今週の週報プレビュー')}<div class="report">${esc(reportText(weekId()).slice(0,450))}</div><div class="tools" style="margin-top:15px">${button('週報の編集へ','gotoLogs')}</div></section>`}
const views={home,tasks,weekly,favorites,news:newsView,writer:writerView,logs,ideas,apps:appDirectory,settings,more,gallery:galleryView,pokemon:pokemonView,damage:damageView};const labels={gallery:'画像共有',pokemon:'ポケモン検索',damage:'ダメージ計算・履歴',home:'ホーム',tasks:'タスク管理',weekly:'週間チェック',favorites:'お気に入りサイト',news:'ゲームニュース',writer:'敬語・文章作成',logs:'週報・作業ログ',ideas:'アイデアBOX',apps:'便利アプリ集',settings:'設定',more:'その他'};
function render(){let d=new Date();document.getElementById('today').textContent=`${d.getFullYear()}年${d.getMonth()+1}月${d.getDate()}日（${DAYS[d.getDay()]}）`;document.getElementById('pageTitle').textContent=labels[page];document.getElementById('sidenav').innerHTML=nav.slice(0,4).concat([['news','◈','ゲームニュース'],['writer','✉','敬語変換'],['gallery','▧','画像共有'],['pokemon','◉','ポケモン検索'],['damage','⌗','ダメージ計算'],['logs','▤','週報'],['ideas','✧','アイデア'],['apps','▦','便利アプリ'],['settings','⚙','設定']]).map(x=>`<button class="navitem ${page===x[0]?'active':''}" data-page="${x[0]}"><span class="ni">${navIcon(x[0])}</span>${x[2]}</button>`).join('');document.getElementById('bottomnav').innerHTML=nav.map(x=>`<button class="${page===x[0]||x[0]==='more'&&['more','news','writer','gallery','pokemon','damage','logs','ideas','apps','settings'].includes(page)?'active':''}" data-page="${x[0]}"><span class="ico">${navIcon(x[0])}</span>${x[2]}</button>`).join('');document.getElementById('content').innerHTML=views[page]();if(page==='damage')refreshCalcAbilityOptions();}
function formField(label,name,type='text',value='',extra=''){return `<div class="field"><label for="f_${name}">${label}</label>${type==='textarea'?`<textarea id="f_${name}" name="${name}" ${extra}>${esc(value)}</textarea>`:type==='select'?`<select id="f_${name}" name="${name}">${extra.split('|').map(v=>`<option ${v===value?'selected':''}>${esc(v)}</option>`).join('')}</select>`:`<input class="input" id="f_${name}" name="${name}" type="${type}" value="${esc(value)}" ${extra}>`}</div>`}
let submitModal=null;
function openModal(title,html,action){document.getElementById('modalTitle').textContent=title;document.getElementById('modalFields').innerHTML=html;submitModal=action;document.getElementById('modal').showModal();}
function values(){return Object.fromEntries(new FormData(document.getElementById('modalForm')))}
function taskModal(id,defaultGroupId=''){
  const task=state.tasks.find(t=>t.id===id)||{title:'',category:'ゲーム制作',priority:'中',status:'未着手',due:'',groupId:defaultGroupId};
  const selectedGroup=knownTaskGroupId(task);
  const groupOptions=['<option value="">未分類（まとまりなし）</option>',...taskGroups().map(g=>`<option value="${esc(g.id)}" ${selectedGroup===g.id?'selected':''}>${esc(g.name)}</option>`)].join('');
  const groupSelect=`<div class="field"><label for="f_groupId">まとまり（任意）</label><select id="f_groupId" name="groupId">${groupOptions}</select><p class="muted">ゲームや作品別に分けたい場合だけ選択します。</p></div>`;
  const fields=formField('タスク名','title','text',task.title,'required maxlength="160"')
    +groupSelect
    +formField('カテゴリ','category','text',task.category)
    +`<div class="fieldrow">${formField('優先度','priority','select',task.priority,'高|中|低')}${formField('状態','status','select',task.status,'未着手|進行中|確認待ち|保留|完了')}</div>`
    +formField('期限','due','date',task.due)+formField('メモ・完了条件（任意）','notes','textarea',task.notes||'','maxlength="2000"');
  openModal(id?'タスクを編集':'タスクを追加',fields,v=>{
    if(!v.title.trim())return toast('タスク名を入力してください');
    v.groupId=taskGroups().some(g=>g.id===v.groupId)?v.groupId:'';
    if(id){
      preserveTaskHistory(task);
      const oldStatus=task.status;
      Object.assign(task,{...v,status:oldStatus});
      setTaskStatus(task,v.status);
    }else{
      const added={...v,id:uid(),finished:v.status==='完了'?todayISO():'',created:todayISO()};
      state.tasks.push(added);
      recordTaskEvent(added,'created');
      if(added.status==='完了')recordTaskEvent(added,'completed');
    }
    return true;
  });
}
function favModal(id){let f=state.favorites.find(f=>f.id===id)||{name:'',url:'',category:'制作・開発',pin:false};openModal(id?'サイトを編集':'サイトを登録',formField('サイト名','name','text',f.name,'required maxlength="100"')+formField('URL（https://〜）','url','url',f.url,'required')+formField('カテゴリ','category','select',f.category,categories.join('|'))+`<label class="field"><input type="checkbox" name="pin" ${f.pin?'checked':''}> ホームに固定する</label>`,v=>{if(!v.name.trim())return toast('サイト名を入力してください');let url=v.url.trim();if(!/^https?:\/\//i.test(url))return toast('http:// または https:// から始まるURLを入力してください');try{let parsed=new URL(url);if(!['http:','https:'].includes(parsed.protocol))throw 0}catch{return toast('有効なURLを入力してください')}v.url=url;v.pin=v.pin==='on';if(id)Object.assign(f,v);else state.favorites.push({...v,id:uid()});return true})}
function checkModal(){openModal('毎週のチェック項目を追加',formField('チェック項目','title','text','','required maxlength="140"')+formField('分類','cat','select','制作','制作|学校|学習|整理|週報|生活|その他'),v=>{if(!v.title.trim())return toast('項目名を入力してください');state.checks.push({...v,id:uid()});return true})}
function logModal(){openModal('作業ログを追加',formField('日付','date','date',todayISO())+formField('週報の分類','type','select','対応','対応|できなかった|その他')+formField('内容・タスク名','title','text','','required maxlength="160"')+formField('補足','detail','textarea',''),v=>{if(!v.title.trim()||!v.date)return toast('日付と内容を入力してください');state.logs.push({...v,id:uid()});return true})}
function ideaModal(){openModal('アイデアをメモ',formField('タイトル','title','text','','required maxlength="160"')+formField('分類','category','select','ゲーム企画','ゲーム企画|改善案|バグ|デザイン|学習|その他')+formField('メモ','detail','textarea',''),v=>{if(!v.title.trim())return toast('タイトルを入力してください');state.ideas.push({...v,date:todayISO(),id:uid()});return true})}
function removeFrom(arr,id){let i=arr.findIndex(x=>x.id===id);if(i>=0)arr.splice(i,1)}
const actions={
prevTaskWeek:()=>{taskWeekShift--;taskSelectMode=false;selectedTaskIds.clear();render()},
nextTaskWeek:()=>{taskWeekShift++;taskSelectMode=false;selectedTaskIds.clear();render()},
currentTaskWeek:()=>{taskWeekShift=0;taskSelectMode=false;selectedTaskIds.clear();render()},
toggleTaskAll:()=>{taskViewAll=!taskViewAll;taskSelectMode=false;selectedTaskIds.clear();render()},
toggleTaskSelect:()=>toggleTaskSelection(),
selectVisibleTasks:()=>selectVisibleTasks(),
clearSelectedTasks:()=>clearSelectedTasks(),
selectTaskGroup:id=>selectTaskGroup(id),
deleteSelectedTasks:()=>deleteSelectedTasks(),
importTaskBatch:()=>document.getElementById('taskBatchFile')?.click(),newTask:()=>taskModal(null,taskGroupFilter!=='all'&&taskGroupFilter!=='ungrouped'?taskGroupFilter:''),newTaskForGroup:id=>taskModal(null,id==='ungrouped'?'':id),newTaskGroup:()=>taskGroupModal(),editTaskGroup:id=>taskGroupModal(id),deleteTaskGroup:id=>deleteTaskGroup(id),filterTaskGroup:id=>{taskGroupFilter=id;selectedTaskIds.clear();render()},editTask:id=>taskModal(id),deleteTask:id=>{if(confirm('このタスクを完全に削除しますか？\n元に戻せません。')){removeFrom(state.tasks,id);if(Array.isArray(state.taskEvents))state.taskEvents=state.taskEvents.filter(e=>e.taskId!==id);save();render()}},newFav:()=>favModal(),editFav:id=>favModal(id),deleteFav:id=>{if(confirm('このサイトを削除しますか？')){removeFrom(state.favorites,id);save();render()}},newCheck:checkModal,removeCheck:id=>{if(confirm('このチェック項目を削除しますか？')){removeFrom(state.checks,id);for(const done of Object.values(state.weekDone))delete done[id];save();render()}},newLog:logModal,deleteLog:id=>{if(confirm('この作業ログを削除しますか？')){removeFrom(state.logs,id);save();render()}},newIdea:ideaModal,deleteIdea:id=>{if(confirm('このメモを削除しますか？')){removeFrom(state.ideas,id);save();render()}},prevWeek:()=>{weeklyShift--;render()},nextWeek:()=>{weeklyShift++;render()},currentWeek:()=>{weeklyShift=0;render()},prevReport:()=>{reportShift--;render()},nextReport:()=>{reportShift++;render()},currentReport:()=>{reportShift=0;render()},resetWeek:()=>{if(confirm('表示中の週のチェックをすべて未完了に戻しますか？')){state.weekDone[weekId(weeklyShift)]={};save();render()}},copyReport:()=>copyWeeklyReport(),openTeams:()=>window.open('https://teams.microsoft.com/','_blank','noopener'),export:()=>{const a=document.createElement('a'),blob=new Blob([JSON.stringify({app:'MyDesk',version:1,exportedAt:new Date().toISOString(),data:state},null,2)],{type:'application/json'});a.href=URL.createObjectURL(blob);a.download=`mydesk-backup-${todayISO()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000);toast('バックアップを書き出しました')},import:()=>document.getElementById('importFile').click()};
for(const [from,to] of Object.entries({gotoTasks:'tasks',gotoWeekly:'weekly',gotoFav:'favorites',gotoLogs:'logs',gotoIdeas:'ideas',gotoApps:'apps',gotoSettings:'settings',gotoNews:'news',gotoWriter:'writer',gotoGallery:'gallery',gotoPokemon:'pokemon',gotoDamage:'damage'})){actions[from]=()=>setPage(to)}
document.addEventListener('click',e=>{const node=e.target.closest('[data-page],[data-act]');if(!node)return;const pg=node.dataset.page;if(pg){setPage(pg);return}const act=node.dataset.act;if(actions[act]){e.preventDefault();actions[act](node.dataset.id)}});
document.addEventListener('change',async e=>{if(e.target.matches('[data-selecttask]')){toggleSelectedTask(e.target.dataset.selecttask,e.target.checked);return;}else if(e.target.id==='taskBatchFile'){await importTaskBatch(e.target.files?.[0]);e.target.value='';return;}else if(e.target.matches('[data-checktask]')){const t=state.tasks.find(x=>x.id===e.target.dataset.checktask);if(t){setTaskStatus(t,e.target.checked?'完了':'未着手');save();render()}}else if(e.target.matches('[data-checkweek]')){const w=weekId(weeklyShift),id=e.target.dataset.checkweek;state.weekDone[w]??={};state.weekDone[w][id]=e.target.checked;save();render()}else if(e.target.id==='importFile'){const file=e.target.files[0];if(!file)return;try{if(file.size>5_000_000)throw Error('ファイルが大きすぎます');const obj=JSON.parse(await file.text());const data=obj.data;if(obj.app!=='MyDesk'||!data||!Array.isArray(data.tasks)||!Array.isArray(data.favorites)||!Array.isArray(data.checks)||!Array.isArray(data.logs)||!Array.isArray(data.ideas)||!data.weekDone||typeof data.weekDone!=='object')throw Error('MyDeskのバックアップファイルではありません');if(!confirm('現在のすべてのデータをバックアップの内容で置き換えますか？'))return;state=data;save();render();toast('読み込みが完了しました')}catch(err){toast('読み込み失敗：'+err.message)}e.target.value=''}});
document.addEventListener('input',e=>{if(e.target.id==='searchTasks'||e.target.id==='searchFav'){filter=e.target.value.toLowerCase();const sel=e.target.selectionStart;render();const input=document.getElementById(e.target.id);input.focus();input.setSelectionRange(sel,sel)}});
document.getElementById('quickAdd').onclick=()=>taskModal();
document.getElementById('modalSave').onclick=()=>{const form=document.getElementById('modalForm');if(!form.reportValidity())return;const result=submitModal?.(values());if(result===true){save();document.getElementById('modal').close();render();toast('保存しました')}};
document.getElementById('modalForm').addEventListener('submit',e=>{e.preventDefault();document.getElementById('modalSave').click()});
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});
render();
wireFeatureActions();
wireExtraActions();
