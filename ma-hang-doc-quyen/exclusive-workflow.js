const workflowStatus = {'Chờ duyệt':'warn','Đã duyệt':'good','Từ chối':'danger'};
const walletTypes = {commission:'Hoa hồng',bonus:'Thưởng đơn đầu'};
const walletKey = 'blive-wallet-v1';
const walletFilters = {};
let showWalletFilters = false;
const nominationFilters = {};
let wallet;

function dayKey(epoch){
  return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Ho_Chi_Minh'}).format(epoch);
}
function displayTime(epoch){
  return epoch ? new Intl.DateTimeFormat('vi-VN',{dateStyle:'short',timeStyle:'short',timeZone:'Asia/Ho_Chi_Minh'}).format(epoch) : '—';
}
function initializeExclusiveWorkflow(){
  const examples=[
    {id:'DH-MAU-001',sku:'TDV-DAU-GOI',ward:0,quantity:2,price:235000,at:Date.now()-86400000},
    {id:'DH-MAU-002',sku:'TDV-SUA-TAM',ward:0,quantity:1,price:195000,at:Date.now()-172800000},
    {id:'DH-MAU-003',sku:'TDV-SUA-TAM',ward:1,quantity:3,price:195000,at:Date.now()-259200000}
  ];
  const entries=examples.flatMap(order=>[
    walletLine(order,'director','GĐ-101',1),
    walletLine(order,'manager','QL-001',2),
    walletLine(order,'worker',order.ward===0?'NPP-101':'NPP-102',3)
  ]);
  wallet=read(walletKey,{entries,orders:examples.map(order=>order.id),seen:[]});
}
function addPackage(button){
  const grid=button.form.querySelector('.package-grid');
  const ids=new Set([...grid.children].map(field=>field.dataset.packageId));
  let suffix=1;
  while(ids.has('extra-'+suffix))suffix++;
  grid.insertAdjacentHTML('beforeend',packageFields('extra-'+suffix,{},grid.childElementCount+1));
  grid.lastElementChild.querySelector('input').focus();
}
function savePackages(data,form){
  const values=Object.fromEntries(data);
  const amount=key=>values[key]===''?null:Number(values[key]);
  const ids=[...form.querySelectorAll('[data-package-id]')].map(field=>field.dataset.packageId);
  const next=Object.fromEntries(ids.map(id=>[id,{
    wards:amount(id+'-wards'),price:amount(id+'-price'),warehouse:amount(id+'-warehouse'),
    referral:amount(id+'-referral'),community:amount(id+'-community')
  }]));
  if(new Set(Object.values(next).map(item=>item.wards)).size!==ids.length){
    notice('Đã có gói trùng số xã/phường. Vui lòng nhập số khác.',true);
    return;
  }
  const nextRules={...rules,managerRate:amount('managerRate'),workerRate:amount('workerRate'),directorRate:amount('directorRate'),scope:values.scope};
  if([nextRules.managerRate,nextRules.workerRate,nextRules.directorRate].some(value=>value===null)){
    notice('Nhập tỷ lệ hoa hồng cho đủ ba vai trò.',true);
    return;
  }
  try {
    localStorage.setItem('blive-packages-v2',JSON.stringify(next));
    localStorage.setItem('blive-rules-v1',JSON.stringify(nextRules));
  }catch {notice('Chưa lưu được cấu hình trong trình duyệt.',true);return;}
  packages=next;
  rules=nextRules;
  message='Đã lưu cấu hình gói xã/phường và hoa hồng.';
  render();
}
function nominationList(admin){
  return '<div class="card workflow-list"><h2>Danh sách đề cử</h2><form id="nomination-filter" class="workflow-filters">'+
    '<label>Tìm đề cử<input type="search" name="query" placeholder="Mã hàng, xã/phường, ID NPP, SĐT" value="'+esc(nominationFilters.query)+'"></label>'+
    '<label>Mã hàng<select name="sku">'+options({'':'Tất cả mã hàng',...productOptions()},nominationFilters.sku??'')+'</select></label>'+
    '<label>Trạng thái<select name="status">'+options({'':'Tất cả trạng thái',...Object.fromEntries(Object.keys(workflowStatus).map(key=>[key,key]))},nominationFilters.status??'')+'</select></label>'+
    '<button type="button" class="secondary" data-workflow="clear-nominations">Xóa lọc</button></form>'+
    nominationTable(admin)+'</div>';
}
function nominationTable(admin){
  const rows=[...record.nominations].reverse();
  return '<div class="scroll"><table><thead><tr><th>Ngày gửi</th><th>Mã hàng độc quyền</th><th>Xã/phường</th><th>ID NPP</th><th>SĐT</th><th>Trạng thái</th>'+
    (admin?'<th>Thao tác</th>':'')+'</tr></thead><tbody>'+
    rows.map(item=>'<tr data-nomination-row data-sku="'+esc(item.sku)+'" data-status="'+esc(item.status)+'" data-query="'+esc([item.sku,products[item.sku],wardName(record.province,item.ward),item.id,item.phone].join(' '))+'">'+
      '<td>'+displayTime(item.submittedAt)+'</td><td><strong>'+esc(item.sku)+'</strong><small>'+esc(products[item.sku])+'</small></td>'+
      '<td>'+esc(wardName(record.province,item.ward))+'</td><td>'+esc(item.id)+'</td><td>'+esc(item.phone||'—')+'</td>'+
      '<td>'+tag(item.status,workflowStatus[item.status])+(item.reason?'<small>'+esc(item.reason)+'</small>':'')+'</td>'+
      (admin?'<td><div class="allocation-actions">'+(item.status==='Chờ duyệt'?'<button class="primary" data-workflow="approve" data-key="'+esc(item.key)+'">Duyệt</button><button class="secondary" data-workflow="reject" data-key="'+esc(item.key)+'">Từ chối</button>':'—')+'</div></td>':'')+
      '</tr>').join('')+'</tbody></table></div><p class="muted small workflow-empty" id="nomination-empty" hidden>Không có đề cử phù hợp.</p>';
}
function filterNominations(){
  const form=document.querySelector('#nomination-filter');
  if(!form)return;
  Object.assign(nominationFilters,Object.fromEntries(new FormData(form)));
  let count=0;
  main.querySelectorAll('[data-nomination-row]').forEach(row=>{
    row.hidden=Boolean((nominationFilters.status&&row.dataset.status!==nominationFilters.status)||(nominationFilters.sku&&row.dataset.sku!==nominationFilters.sku))||!matches(row.dataset.query,nominationFilters.query);
    if(!row.hidden)count++;
  });
  document.querySelector('#nomination-empty').hidden=count>0;
}
function openNominationWards(){
  return record.assigned.filter(ward=>!record.assignees[ward]&&!areaConflict(record,ward));
}
function nominations(){
  const available=openNominationWards();
  return heading('Đề cử người phụ trách','Gửi thông tin NPP để Admin duyệt.',rolePicker())+
    (role==='manager'?'<div class="card"><h2>Gửi đề cử</h2><form id="nomination"><div class="fields">'+
      '<label>Mã hàng độc quyền<select name="sku" required><option value="">Chọn mã hàng</option>'+options({[record.sku]:record.sku+' · '+products[record.sku]},'')+'</select></label>'+
      '<label>Tỉnh/thành<select name="province" required>'+provinceOptions('',{[record.province]:provinces[record.province]})+'</select></label>'+
      '<label>Xã/phường<select name="ward" disabled required>'+regionWardOptions('')+'</select></label>'+
      '<label>ID NPP<input name="id" required maxlength="32" placeholder="Ví dụ NPP-103" aria-describedby="nomination-id-error"><span class="field-error" id="nomination-id-error"></span></label>'+
      '<label>Số điện thoại<input type="tel" name="phone" required maxlength="20" autocomplete="off" placeholder="SĐT của NPP"></label></div>'+
      '<div class="actions"><button class="primary"'+(available.length?'':' disabled')+'>Gửi duyệt</button></div></form>'+statusBox()+'</div>'+nominationList(false):
      '<div class="card"><p class="muted">Mục gửi đề cử dành cho quản lý mã hàng.</p></div>');
}
function reviewNominations(){
  return heading('Duyệt đề cử','Kiểm tra thông tin NPP và địa bàn trước khi duyệt.')+
    statusBox()+nominationList(true)+'<dialog class="allocation-dialog" id="workflow-dialog" aria-labelledby="workflow-title"></dialog>';
}
function submitNomination(data,form){
  if(mode!=='user'||role!=='manager')return;
  const sku=data.get('sku'), province=data.get('province'), rawWard=data.get('ward'), ward=Number(rawWard);
  const id=String(data.get('id')).trim().toUpperCase();
  const phone=String(data.get('phone')).replace(/[\s().-]/g,'');
  if(sku!==record.sku||province!==record.province||!rawWard||!record.assigned.includes(ward)||areaConflict(record,ward)){
    notice('Chọn mã hàng và xã/phường thuộc hồ sơ của anh/chị.',true);return;
  }
  if(record.assignees[ward]){notice('Xã/phường này đã có người phụ trách hoặc đề cử chờ duyệt.',true);return;}
  if(!id||validateNominationId(form.elements.namedItem('id'))){notice('Kiểm tra lại ID NPP.',true);return;}
  if(!/^\+?\d{8,15}$/.test(phone)){notice('Số điện thoại chưa đúng định dạng.',true);return;}
  const next=structuredClone(record);
  const item={id,phone,sku,ward,key:crypto.randomUUID(),submittedAt:Date.now(),status:'Chờ duyệt'};
  next.assignees[ward]={id,phone,nominationKey:item.key,approved:false};
  next.nominations.push(item);
  commitNomination(next,'Đã gửi đề cử. Trạng thái: Chờ duyệt.');
}
function commitNomination(next,text){
  try {saveAllocations(next,otherAssignments,allocationHistory);}
  catch {notice('Chưa lưu được đề cử trong trình duyệt.',true);return;}
  record=next;
  draft=structuredClone(record);
  message=text;
  render();
}
function decideNomination(key,approve,reason=''){
  if(mode!=='admin')return;
  const next=structuredClone(record);
  const item=next.nominations.find(entry=>entry.key===key&&entry.status==='Chờ duyệt');
  if(!item)return;
  const pending=next.assignees[item.ward];
  const matchesSlot=pending?.id===item.id&&!pending.approved;
  if(approve){
    if(!matchesSlot||item.sku!==next.sku||!next.assigned.includes(item.ward)||areaConflict(next,item.ward)){
      notice('Địa bàn hoặc mã hàng đã thay đổi. Kiểm tra lại đề cử trước khi duyệt.',true);return;
    }
    const duplicate=allocationRows().find(row=>row.key!=='current:'+item.ward&&row.sku===item.sku&&row.assignee?.id.toUpperCase()===item.id);
    if(duplicate){notice('ID NPP đã được gán cho xã/phường khác của mã hàng.',true);return;}
    pending.approved=true;
  }else if(matchesSlot){
    delete next.assignees[item.ward];
  }
  item.status=approve?'Đã duyệt':'Từ chối';
  item.reason=reason;
  item.reviewedAt=Date.now();
  commitNomination(next,approve?'Đã duyệt đề cử '+item.id+'.':'Đã từ chối đề cử '+item.id+'.');
}
function walletLine(order,role,account,rate,amount){
  return {...order,key:order.id+':'+role,role,account,rate,amount:amount??Math.round(order.price*order.quantity*rate/100),type:rate===null?'bonus':'commission'};
}
function activeWalletAccount(){
  if(role==='manager')return record.manager;
  if(role==='worker')return Object.entries(record.assignees).find(([ward,item])=>record.assigned.includes(Number(ward))&&item.approved)?.[1]?.id??'NPP-101';
  if(role==='director')return record.referrerRole==='director'?record.referrerId:'GĐ-101';
  if(role==='community')return record.referrerRole==='community'?record.referrerId:referredCommunity(record);
  return route(record.province,record.ward)?.id??'TK-01';
}
function visibleWalletEntries(){
  const account=activeWalletAccount();
  return wallet.entries.filter(item=>item.role===role&&item.account===account).sort((a,b)=>b.at-a.at);
}
function walletTitle(item){
  return item.rate===null?'Thưởng đơn đầu · Mã hàng độc quyền':'Hoa hồng mã hàng độc quyền '+item.rate+'%';
}
function walletWard(item){
  return wardName(item.province??record.province,item.ward);
}
function walletForm(){
  const f=walletFilters;
  return '<form class="workflow-filters" id="wallet-filter"'+(showWalletFilters?'':' hidden')+'><label>Tìm đơn hoặc mã hàng<input name="query" type="search" value="'+esc(f.query)+'" placeholder="Số đơn, mã hoặc tên sản phẩm"></label>'+
    '<label>Mã hàng<select name="sku">'+options({'':'Tất cả mã hàng',...productOptions()},f.sku??'')+'</select></label>'+
    '<label>Tỉnh/thành<select name="province">'+provinceOptions(f.province??'',provinces,'Tất cả tỉnh/thành')+'</select></label>'+
    '<label>Xã/phường<select name="ward"'+(f.province?'':' disabled')+'>'+regionWardOptions(f.province,f.ward??'',wardIds,'Tất cả xã/phường')+'</select></label>'+
    '<label>Loại khoản nhận<select name="type">'+options({'':'Tất cả',...walletTypes},f.type??'')+'</select></label>'+
    '<label>Từ ngày<input type="date" name="from" value="'+esc(f.from)+'"></label><label>Đến ngày<input type="date" name="to" value="'+esc(f.to)+'"></label>'+
    '<button type="button" class="secondary" data-workflow="clear-wallet">Xóa lọc</button></form>';
}
function walletDialog(){
  return '<dialog class="allocation-dialog wallet-dialog" id="workflow-dialog" aria-labelledby="workflow-title"></dialog>';
}
function earnings(){
  const entries=visibleWalletEntries();
  const rates={director:rules.directorRate??1,manager:rules.managerRate,worker:rules.workerRate};
  return heading('Ví hoa hồng','Xem từng khoản đã cộng và đơn hàng phát sinh.',rolePicker())+
    '<div class="metrics">'+metric('Đã cộng vào ví',cash(entries.reduce((total,item)=>total+item.amount,0)),roles[role])+
    metric('Số giao dịch',entries.length,'Khoản đã ghi nhận')+
    metric('Tỷ lệ hoa hồng',rates[role]===undefined?'—':rates[role]+'%',esc(activeWalletAccount()))+'</div>'+
    '<section class="card wallet-history"><div class="wallet-history-head"><h2>Lịch sử giao dịch gần đây</h2>'+
    '<button type="button" class="wallet-link" data-workflow="toggle-wallet" aria-expanded="'+showWalletFilters+'" aria-controls="wallet-filter">Bộ lọc &amp; Xem tất cả</button></div>'+
    walletForm()+'<ul class="wallet-transactions">'+entries.map(item=>
      '<li data-wallet-row data-key="'+esc(item.key)+'"><span class="wallet-credit-icon" aria-hidden="true">↑</span><div class="wallet-transaction-info">'+
      '<strong>'+esc(walletTitle(item))+'</strong><p>Đơn '+esc(item.id)+' · Mã hàng '+esc(item.sku)+'</p>'+
      '<p class="wallet-location">Xã/phường: '+esc(walletWard(item))+'</p><time datetime="'+new Date(item.at).toISOString()+'">'+displayTime(item.at)+'</time>'+
      '<div class="wallet-row-actions">'+(item.type==='commission'?'<span class="wallet-pill">Xã/phường hưởng hoa hồng: '+esc(walletWard(item))+'</span>':'')+
      '<button type="button" class="wallet-link wallet-pill" data-workflow="detail" data-key="'+esc(item.key)+'">ⓘ Chi tiết cộng ví</button>'+
      '<button type="button" class="wallet-link" data-workflow="order" data-key="'+esc(item.key)+'">Xem đơn</button></div></div>'+
      '<strong class="credit-amount">+'+cash(item.amount)+'</strong></li>').join('')+'</ul>'+
    '<p class="muted small workflow-empty" id="wallet-empty" hidden>Không có giao dịch phù hợp.</p></section>'+walletDialog();
}
function filterWallet(){
  const form=document.querySelector('#wallet-filter');
  if(!form)return;
  Object.assign(walletFilters,Object.fromEntries(new FormData(form)));
  const entries=new Map(visibleWalletEntries().map(item=>[item.key,item]));
  const f=walletFilters;
  let count=0;
  main.querySelectorAll('[data-wallet-row]').forEach(row=>{
    const item=entries.get(row.dataset.key), date=dayKey(item.at);
    row.hidden=showWalletFilters?!(matches([item.id,item.sku,products[item.sku],walletWard(item)].join(' '),f.query)&&
      (!f.sku||item.sku===f.sku)&&(!f.province||(item.province??'A')===f.province)&&(!f.ward||String(item.ward)===f.ward)&&(!f.type||item.type===f.type)&&
      (!f.from||date>=f.from)&&(!f.to||date<=f.to)):count>=5;
    if(!row.hidden)count++;
  });
  document.querySelector('#wallet-empty').hidden=count>0;
}
function notifications(){
  const entries=visibleWalletEntries();
  const unread=entries.filter(item=>!wallet.seen.includes(item.key)).length;
  return heading('Thông báo','Các khoản thưởng và hoa hồng đã cộng vào ví.',rolePicker())+
    '<div class="card"><div class="cardhead"><h2>Thông báo ví hoa hồng</h2>'+tag(unread+' chưa đọc')+'</div>'+
    (entries.length?entries.map(item=>'<div class="notification-row"><div><strong>'+esc(walletTitle(item))+' · Đơn '+esc(item.id)+'</strong>'+
      '<p>'+esc(item.sku)+' · '+esc(products[item.sku])+' · '+esc(walletWard(item))+'</p>'+
      '<small>'+displayTime(item.at)+'</small></div><div class="notification-action"><strong class="credit-amount">+'+cash(item.amount)+'</strong>'+
      (!wallet.seen.includes(item.key)?tag('Mới','good'):'')+'<button class="secondary" data-workflow="detail" data-key="'+esc(item.key)+'">Xem chi tiết</button></div></div>').join(''):
      '<p class="muted">Chưa có thông báo hoa hồng.</p>')+'</div>'+walletDialog();
}
function openWalletDetail(key,orderView=false){
  const item=visibleWalletEntries().find(entry=>entry.key===key);
  if(!item)return;
  if(!wallet.seen.includes(key)){
    const next={...wallet,seen:[...wallet.seen,key]};
    try {localStorage.setItem(walletKey,JSON.stringify(next));wallet=next;} catch {}
    if(page==='notifications')render();
  }
  const subtotal=item.quantity*item.price;
  const note=item.rate===null?'Thưởng cố định của đơn đầu.':
    'Đơn có mã '+item.sku+' giao đến '+walletWard(item)+', được ghi nhận cho vai trò '+roles[item.role]+'.';
  const dialog=document.querySelector('#workflow-dialog');
  dialog.innerHTML='<h2 id="workflow-title">'+(orderView?'Chi tiết đơn '+esc(item.id):'Chi tiết cộng ví')+'</h2><p class="muted">'+displayTime(item.at)+' · Đã cộng ví</p>'+
    '<p>'+esc(note)+'</p><dl class="wallet-detail-grid"><dt>Mã đơn</dt><dd>'+esc(item.id)+'</dd><dt>Sản phẩm</dt><dd>'+esc(products[item.sku])+'</dd><dt>Mã hàng</dt><dd>'+esc(item.sku)+'</dd>'+
    '<dt>Địa bàn giao hàng</dt><dd>'+esc(walletWard(item))+'</dd><dt>Số lượng</dt><dd>'+item.quantity+'</dd>'+
    '<dt>Giá niêm yết mỗi sản phẩm</dt><dd>'+cash(item.price)+'</dd><dt>Giá trị dòng hàng</dt><dd>'+cash(subtotal)+'</dd>'+
    (item.rate===null?'':'<dt>Tỷ lệ hoa hồng</dt><dd>'+item.rate+'%</dd>')+'</dl>'+
    '<p class="wallet-formula">'+(item.rate===null?'Thưởng cố định':item.quantity+' × '+cash(item.price)+' × '+item.rate+'%')+
    ' = <strong>'+cash(item.amount)+'</strong></p><div class="actions"><button class="primary" data-workflow="close">Đóng</button></div>';
  dialog.showModal();
}
function simulate(){
  return heading('Mô phỏng đơn hàng','Tính thử quyền lợi và ghi nhận vào ví trong bản mẫu.')+
    '<div class="grid"><form class="card" id="simulate-form"><h2>Thông tin đơn hàng</h2><div class="fields">'+
    '<label>Mã đơn<input name="order" maxlength="40" required value="'+esc(simulation.id)+'"></label>'+
    '<label>Loại đơn<select name="type">'+options({first:'Đơn đầu · Gói '+wardLimit(record)+' xã/phường',later:'Đơn từ lần thứ hai'},simulation.type)+'</select></label>'+
    '<label>Tỉnh/thành<select name="province" required>'+provinceOptions(simulation.province)+'</select></label>'+
    '<label>Xã/phường nhận hàng<select name="ward" required'+(simulation.province?'':' disabled')+'>'+regionWardOptions(simulation.province,simulation.ward)+'</select></label>'+
    '<label>Mã hàng<select name="sku">'+options(productOptions(),simulation.sku)+'</select></label>'+
    '<label>Giá niêm yết mỗi sản phẩm (đ)<input name="price" type="number" min="1" max="1000000000" required value="'+simulation.price+'"></label>'+
    '<label>Số lượng<input name="quantity" type="number" min="1" max="100000" required value="'+simulation.quantity+'"></label>'+
    '<label class="wide check"><input type="checkbox" name="eligible"'+(simulation.eligible?' checked':'')+'> Đơn đủ điều kiện ghi nhận</label>'+
    '<label class="wide check"><input type="checkbox" name="tree"'+(simulation.tree?' checked':'')+'> NPP thuộc tuyến GĐPTKH</label></div>'+
    '<div class="actions"><button class="secondary" value="preview">Tính thử</button><button class="primary" value="credit">Ghi nhận vào ví mẫu</button></div>'+statusBox()+
    '</form><div class="card" id="sim-result"></div></div>';
}
function earningsForOrder(order){
  if(!order.province||order.ward===''||order.ward===null)return {error:'Chọn tỉnh/thành rồi chọn xã/phường nhận hàng.',entries:[]};
  if(!order.eligible)return {error:'Đơn chưa đủ điều kiện ghi nhận.',entries:[]};
  const matched=record.sku===order.sku&&record.province===order.province&&record.assigned.includes(order.ward);
  const entries=[], pending=[];
  if(order.type==='first'){
    if(!matched||record.ward!==order.ward)return {error:'Đơn đầu phải khớp mã hàng và xã/phường nhận hàng trên hồ sơ.',entries:[]};
    const plan=currentPackage(record), community=referredCommunity(record);
    const readAmount=(field,legacy)=>Object.hasOwn(plan,field)?plan[field]:record.packageId==='p10'?legacy:null;
    const bonus=(role,id,amount)=>{
      if(!id||amount===null||amount===undefined){pending.push(roles[role]);return;}
      if(amount>0)entries.push(walletLine(order,role,id,null,amount));
    };
    bonus('warehouse',route(order.province,order.ward)?.id,readAmount('warehouse',rules.warehouse));
    bonus(record.referrerRole,record.referrerId,readAmount('referral',rules.director));
    if(community)bonus('community',community,readAmount('community',rules.community));
  }else{
    if(matched){
      entries.push(walletLine(order,'manager',record.manager,rules.managerRate));
      const person=record.assignees[order.ward];
      if(person?.approved)entries.push(walletLine(order,'worker',person.id,rules.workerRate));
      else pending.push('Phần '+rules.workerRate+'% thuộc công ty · địa bàn chưa có người phụ trách');
    }
    if(record.referrerRole==='director'&&order.tree&&(matched||rules.scope==='tree')){
      entries.push(walletLine(order,'director',record.referrerId,rules.directorRate??1));
    }
  }
  return {entries,pending};
}
function simulationResult(){
  const result=earningsForOrder(simulation);
  return '<h2>Kết quả tính</h2>'+(result.error?'<p class="callout alert">'+esc(result.error)+'</p>':
    '<p class="muted">'+simulation.quantity+' × '+cash(simulation.price)+' = '+cash(simulation.quantity*simulation.price)+'</p>'+
    result.entries.map(item=>'<div class="row"><div><strong>'+roles[item.role]+(item.rate===null?'':' · '+item.rate+'%')+'</strong><p class="detail">'+esc(item.account)+'</p></div><b>'+cash(item.amount)+'</b></div>').join('')+
    (result.pending.length?'<p class="callout alert">'+esc(result.pending.join(' · '))+'</p>':'')+
    (!result.entries.length?'<p class="muted">Chưa có khoản đủ điều kiện cộng ví.</p>':''));
}
function updateSimulation(data,credit){
  const ward=data.get('ward');
  const order={type:data.get('type'),id:String(data.get('order')).trim().toUpperCase(),province:data.get('province'),ward:ward?Number(ward):'',

    sku:data.get('sku'),price:Number(data.get('price')),quantity:Number(data.get('quantity')),
    eligible:data.has('eligible'),tree:data.has('tree'),at:Date.now()};
  if(!order.id){notice('Nhập mã đơn hàng.',true);return;}
  Object.assign(simulation,order);
  document.querySelector('#sim-result').innerHTML=simulationResult();
  if(!credit){notice('');return;}
  if(wallet.orders.includes(order.id)){notice('Mã đơn đã được ghi nhận. Ví chỉ cộng một lần.',true);return;}
  const result=earningsForOrder(order);
  const entries=result.entries.filter(item=>item.amount>0);
  if(!entries.length){notice(result.error||'Đơn chưa có khoản đủ điều kiện cộng ví.',true);return;}
  const next={...wallet,orders:[...wallet.orders,order.id],entries:[...wallet.entries,...entries]};
  try {localStorage.setItem(walletKey,JSON.stringify(next));wallet=next;}
  catch {notice('Chưa lưu được giao dịch trong trình duyệt.',true);return;}
  notice('Đã ghi nhận '+entries.length+' khoản. Có thể mở Ví hoa hồng hoặc Thông báo để kiểm tra.');
}
function handleWorkflowAction(button){
  const action=button.dataset.workflow;
  if(action==='add-package'){addPackage(button);return;}
  if(action==='discard-package'){
    const field=button.closest('fieldset');
    const grid=field.parentElement;
    field.remove();
    [...grid.children].forEach((item,index)=>{item.querySelector('legend').textContent='Gói '+(index+1);});
    main.querySelector('[data-workflow="add-package"]').focus();
    return;
  }
  if(action==='toggle-wallet'){
    showWalletFilters=!showWalletFilters;
    button.setAttribute('aria-expanded',showWalletFilters);
    document.querySelector('#wallet-filter').hidden=!showWalletFilters;
    filterWallet();
    return;
  }
  if(action==='detail'||action==='order'){openWalletDetail(button.dataset.key,action==='order');return;}
  if(action==='close'){document.querySelector('#workflow-dialog').close();return;}
  if(action==='clear-wallet'){for(const key of Object.keys(walletFilters))delete walletFilters[key];render();return;}
  if(action==='clear-nominations'){for(const key of Object.keys(nominationFilters))delete nominationFilters[key];render();return;}
  if(action==='approve'){decideNomination(button.dataset.key,true);return;}
  if(action==='reject'){
    const dialog=document.querySelector('#workflow-dialog');
    dialog.innerHTML='<h2 id="workflow-title">Từ chối đề cử</h2><form id="reject-nomination"><label>Lý do<input name="reason" required maxlength="200"></label>'+
      '<div class="actions"><button type="button" class="secondary" data-workflow="close">Hủy</button><button class="primary">Xác nhận từ chối</button></div></form>';
    dialog.querySelector('form').addEventListener('submit',event=>{
      event.preventDefault();event.stopPropagation();
      const reason=new FormData(event.target).get('reason').trim();
      if(!reason)return;
      dialog.close();
      decideNomination(button.dataset.key,false,reason);
    });
    dialog.showModal();
  }
}
