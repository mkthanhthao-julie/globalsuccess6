// Trang giao vien: xem bai nop, duyet bai viet, phat am ca lop, xep tang, muc do tu hoc, giao bai.
const API_URL = window.API_URL || '';
const DEMO = !API_URL;
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
async function api(action, data = {}) {
  if (DEMO) return DemoServer[action](data);
  const res = await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action, ...data }) });
  const j = await res.json(); if (j.error) throw new Error(j.error); return j;
}
function toast(m) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = m; document.body.append(d); setTimeout(() => d.remove(), 3500); }
// Moi Unit trong content.js deu duoc doc (U1-B1 ... U6-TK, ca bai luyen them chi cho tang Vung).
const TASKS = Object.entries(CONTENT.units).flatMap(([u, U]) => Object.entries(U.tasks).map(([id, t]) => ({ id, unit: +u, hk: U.hk || 1, ...t })));
// Unit 1-6 la Hoc ky 1; Unit co hk: 2 (Unit 7-12) la Hoc ky 2.
const taskItems = t => [...Object.values(t.tiers || {}), ...Object.values(t.sections || {}).flatMap(x => Object.values(x))].flatMap(b => Array.isArray(b) ? b : b.items || []);
const taskName = id => id === 'DAUVAO' ? 'Kiểm tra đầu vào' : id === 'TL' ? 'Tự luyện' : ((t => t ? `U${t.unit} · ${t.title}` : id)(TASKS.find(t => t.id === id)));
function reportHtml(r, score) {
  const tc = r.tieuChi || {}, names = { taskResponse: 'Task Response', coherenceCohesion: 'Coherence & Cohesion', lexicalResource: 'Lexical Resource', grammaticalRange: 'Grammatical Range & Accuracy' };
  return `<div class="report"><b>Bảng lỗi bản đầu</b>${(r.loi || []).length ? `<table><tr><th>Câu gốc có lỗi</th><th>Loại lỗi</th><th>Câu đã sửa</th><th>Giải thích ngắn gọn</th></tr>${r.loi.map(e => `<tr><td>${esc(e.cauGoc)}</td><td>${esc(e.loaiLoi)}</td><td>${esc(e.suaGoiY)}</td><td>${esc(e.giaiThich)}</td></tr>`).join('')}</table>` : ' không có lỗi'}
    <ul>${Object.entries(names).filter(([k]) => tc[k]).map(([k, n]) => `<li><b>${n}:</b> ${esc(tc[k])}</li>`).join('')}</ul>
    <p>Điểm ước lượng ${score}/10${r.doTinCay ? ', độ tin cậy ' + esc(r.doTinCay) : ''}</p>${(r.canKiemTraDe || []).length ? `<p class="bad">${r.canKiemTraDe.map(esc).join('<br>')}</p>` : ''}
    ${r.banVietLai ? `<p><b>Bản viết lại sạch:</b> ${esc(r.banVietLai)}</p>` : ''}</div>`;
}
let T = { pw: '', lop: '6/1', data: null, tab: 'bai' };
const app = () => $('#app');

function login() {
  app().innerHTML = `<div class="card narrow"><h1>Trang giáo viên</h1>${DEMO ? '<p class="demo">Bản chạy thử, mật khẩu: 1234</p>' : ''}
    <label>Mật khẩu<input id="pw" type="password"></label><button class="primary" id="go">Vào</button></div>`;
  $('#go').onclick = async () => { try { await api('tLogin', { pw: $('#pw').value }); T.pw = $('#pw').value; sessionStorage.tpw = T.pw; load(); } catch (e) { toast(e.message); } };
}
async function load() {
  try { T.data = await api('tOverview', { pw: T.pw, lop: T.lop }); } catch (e) { toast(e.message); return login(); }
  render();
}
function first(res, stt, task) { return res.filter(r => r.stt == stt && r.taskId === task).sort((a, b) => a.time < b.time ? -1 : 1); }

function render() {
  const tabs = [['bai', 'Bài nộp'], ['phatam', 'Phát âm cả lớp'], ['tang', 'Xếp tầng'], ['tuhoc', 'Mức độ tự học'], ['giao', 'Giao bài']];
  app().innerHTML = `<div class="top"><h1>Trang giáo viên</h1><label>Lớp <select id="lop">${['6/1', '6/2', '6/3', '6/4', '6/7'].map(c => `<option ${c === T.lop ? 'selected' : ''}>${c}</option>`).join('')}</select></label></div>
    <div class="tabs">${tabs.map(([k, v]) => `<button data-tab="${k}" class="${T.tab === k ? 'on' : ''}">${v}</button>`).join('')}</div><div id="view"></div>`;
  $('#lop').onchange = e => { T.lop = e.target.value; load(); };
  app().querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { T.tab = b.dataset.tab; render(); });
  ({ bai: viewSubmissions, phatam: viewPron, tang: viewTiers, tuhoc: viewSelfStudy, giao: viewAssign })[T.tab]();
}

// ---- Bai nop ----
function sameDevice(res, r) {
  return res.some(o => o.deviceId === r.deviceId && o.stt != r.stt && Math.abs(new Date(o.time) - new Date(r.time)) < 30 * 60000);
}
function viewSubmissions() {
  const { students, results } = T.data;
  const latest = results.slice().sort((a, b) => a.time < b.time ? 1 : -1)[0];
  const sel = T.task || (latest && latest.taskId) || 'U1-B1';
  const o = ([id, n]) => `<option value="${id}" ${id === sel ? 'selected' : ''}>${esc(n)}</option>`;
  const opts = o(['DAUVAO', 'Kiểm tra đầu vào']) + [1, 2].map(h => (ts => ts.length ? `<optgroup label="Học kỳ ${h}">${ts.map(t => o([t.id, `Unit ${t.unit} · ${t.title}`])).join('')}</optgroup>` : '')(TASKS.filter(t => t.hk === h))).join('');
  const selT = TASKS.find(t => t.id === sel);
  const isWrite = sel === 'DAUVAO' || (selT && taskItems(selT).some(it => it.t === 'write'));
  const rows = students.map(s => {
    const rs = first(results, s.stt, sel);
    if (!rs.length) return { s, html: `<tr><td>${s.stt}</td><td>${esc(s.ten)}</td><td colspan="5" class="muted">Chưa nộp</td></tr>`, flag: 0 };
    const best = rs.reduce((a, b) => b.score > a.score ? b : a), last = rs[rs.length - 1];
    const dev = rs.some(r => sameDevice(results, r));
    const w = last.writing; const need = w && w.flagged;
    const ap = last.approved;
    const writing = w ? `<details><summary>Xem bài viết ${need ? '<b class="bad">(cần cô xem)</b>' : ''}</summary><p><b>Bản đầu:</b> ${esc(w.v1)}</p><p><b>Bản đã sửa:</b> ${esc(w.v2)}</p><p class="muted">Máy: ${w.aiScore}/10. ${esc(w.aiComment || '')}</p>${w.report ? reportHtml(w.report, w.aiScore) : ''}</details>` : '';
    const approve = isWrite && w ? `<input class="diem" data-id="${last.id}" value="${ap ? ap.diem : w.aiScore}" style="width:60px;display:inline"> <input class="nx" data-id="${last.id}" value="${esc(ap ? ap.nhanxet : '')}" placeholder="Nhận xét" style="display:inline;width:180px"> ${ap ? '<span class="good">Đã duyệt</span>' : `<button class="ok1" data-id="${last.id}">Đồng ý</button>`}` : '';
    return { s, flag: need ? 2 : dev ? 1 : 0, approved: !!ap, id: last.id, w, rs, html: `<tr class="${need || dev ? 'flag' : ''}"><td>${s.stt}</td><td>${esc(s.ten)}${dev ? '<br><small class="bad">Cùng máy với bạn khác trong 30 phút</small>' : ''}</td>
      <td>${rs[0].score}<br><button class="det" data-stt="${s.stt}">Xem chi tiết</button><br><button class="det phieu" data-stt="${s.stt}">🖨️ Phiếu kết quả</button></td><td>${best.score}</td><td>${rs.length}</td><td>${new Date(last.time).toLocaleString('vi-VN')}</td><td>${writing}${approve}</td></tr><tr class="detrow" id="det${s.stt}" hidden><td colspan="7"></td></tr>` };
  }).sort((a, b) => b.flag - a.flag);
  const pending = rows.filter(r => r.w && !r.approved && r.flag < 2);
  $('#view').innerHTML = `<div class="card"><label>Bài <select id="task">${opts}</select></label>
    ${isWrite ? `<button class="primary" id="all">Duyệt tất cả bài còn lại (${pending.length})</button> <small class="muted">Bài "cần cô xem" không được duyệt hàng loạt.</small>` : ''}
    <button id="phieuLop">🖨️ In phiếu cả lớp</button></div>
    <div class="scroll"><table><tr><th>STT</th><th>Họ tên</th><th>Lần đầu</th><th>Cao nhất</th><th>Số lần</th><th>Nộp gần nhất</th><th>${isWrite ? 'Bài viết và duyệt' : ''}</th></tr>${rows.map(r => r.html).join('')}</table></div>`;
  $('#task').onchange = e => { T.task = e.target.value; render(); };
  app().querySelectorAll('.phieu').forEach(b => b.onclick = () => {
    const { s, rs } = rows.find(x => x.s.stt == b.dataset.stt);
    Phieu.open(rs.map((r, i) => { const rec = toRec(s, r, rs, i); return { label: `Lần ${i + 1}: ${r.score}/10 · ${new Date(r.time).toLocaleString('vi-VN')}`, recs: [rec], file: Phieu.fileName(rec) }; }), rs.length - 1);
  });
  // In mot lan cho ca lop, xep theo so thu tu, moi em bat dau o trang moi.
  const done = rows.filter(r => r.rs).sort((a, b) => a.s.stt - b.s.stt);
  $('#phieuLop').onclick = () => {
    if (!done.length) return toast('Bài này chưa có em nào nộp.');
    const pick = f => done.map(({ s, rs }) => { const i = f(rs); return toRec(s, rs[i], rs, i); });
    const file = `Phieu ket qua ca lop ${T.lop} - ${sel}`, all = [
      { label: 'Lần gần nhất', recs: pick(rs => rs.length - 1), file },
      { label: 'Lần điểm cao nhất', recs: pick(rs => rs.reduce((m, r, i) => r.score > rs[m].score ? i : m, 0)), file },
      { label: 'Lần đầu', recs: pick(() => 0), file }];
    Phieu.open(done.some(r => r.rs.length > 1) ? all : all.slice(0, 1));
  };
  app().querySelectorAll('.det:not(.phieu)').forEach(b => b.onclick = () => {
    const tr = $('#det' + b.dataset.stt), r = rows.find(x => x.s.stt == b.dataset.stt);
    tr.hidden = !tr.hidden; b.textContent = tr.hidden ? 'Xem chi tiết' : 'Ẩn chi tiết';
    if (!tr.hidden) showDetail(tr.firstChild, r.rs, r.rs.length - 1);
  });
  const collect = id => ({ id, diem: +$(`.diem[data-id="${id}"]`).value, nhanxet: $(`.nx[data-id="${id}"]`).value });
  app().querySelectorAll('.ok1').forEach(b => b.onclick = async () => { await api('tApprove', { pw: T.pw, items: [collect(b.dataset.id)] }); toast('Đã duyệt'); load(); });
  if ($('#all')) $('#all').onclick = async () => { if (!pending.length) return; await api('tApprove', { pw: T.pw, items: pending.map(r => collect(r.id)) }); toast(`Đã duyệt ${pending.length} bài`); load(); };
}

// Tang cua em ngay sau lan nop nay: uu tien dong lich su do chinh bai nay tao ra, roi den lan doi gan nhat truoc do.
function tiersAfter(s, r) {
  if (!s.tiers || !(r.taskId === 'DAUVAO' || /-TK$/.test(r.taskId))) return null;
  const log = (T.data.tierLog || []).filter(x => x.stt == s.stt).sort((a, b) => a.time < b.time ? -1 : 1);
  return Object.fromEntries(Object.keys(SKILLS).map(k => {
    const l = log.filter(x => x.k === k), own = l.find(x => x.bai === r.taskId), before = l.filter(x => x.time <= r.time).pop(), after = l.find(x => x.time > r.time);
    return [k, own ? own.moi : before ? before.moi : after && after.cu ? after.cu : s.tiers[k]];
  }));
}
const toRec = (s, r, rs, i) => ({ ...r, ten: s.ten, lop: T.lop, stt: s.stt, tiers: tiersAfter(s, r), lan: rs.length > 1 ? `${i + 1}/${rs.length}` : 0 });

// Bang chi tiet tung cau cua mot lan nop (giong ban nhan xet hoc sinh thay sau khi nop).
function showDetail(td, rs, k) {
  const r = rs[k], d = r.details || [], TYPE = { mcq: 'Trắc nghiệm', tf: 'Đúng/Sai', gap: 'Điền từ', order: 'Sắp xếp câu', speak: 'Phát âm', write: 'Viết' };
  const lv = p => p >= 80 ? ['Tốt', 'good'] : p >= 50 ? ['Đạt', 'ok'] : ['Cần luyện thêm', 'bad'];
  const mark = x => x.t === 'speak' || x.t === 'write' ? `<span class="lv ${lv(x.ok)[1]}">${x.ok}% → ${lv(x.ok)[0]}</span>` : x.ok >= 100 ? '<span class="lv good">✓ Đúng</span>' : '<span class="lv bad">✗ Sai</span>';
  const ans = x => x.t === 'speak' ? (x.a ? `Máy nghe được: <i>${esc(x.a)}</i>` : '') + (x.tries ? ` <small class="muted">(${x.tries} lần đọc)</small>` : '') : esc(x.a);
  const sk = Object.entries(r.skillScores || {}).map(([s, v]) => `<span class="tier">${SKILLS[s] || s}: ${v}/10</span>`).join(' ');
  const wrong = d.filter(x => x.ok < (x.t === 'speak' || x.t === 'write' ? 50 : 100)).length;
  td.innerHTML = `<div class="detail">
    <div class="det-head">${rs.length > 1 ? `<label>Lần nộp <select class="lan">${rs.map((x, i) => `<option value="${i}" ${i === k ? 'selected' : ''}>Lần ${i + 1}: ${x.score}/10 · ${new Date(x.time).toLocaleString('vi-VN')}</option>`).join('')}</select></label>` : `<b>Lần nộp duy nhất: ${r.score}/10</b>`}
      <span class="muted">Làm trong ${Math.round((r.durationSec || 0) / 60)} phút · ${d.length} câu, ${wrong} câu sai hoặc cần luyện</span></div>
    ${sk ? `<div class="tiers">${sk}</div>` : ''}
    ${d.length ? `<table class="det-tb"><tr><th>#</th><th>Kỹ năng</th><th>Câu hỏi / từ</th><th>Em trả lời</th><th>Đáp án đúng</th><th>Kết quả</th></tr>${d.map((x, i) => `<tr class="${x.ok < (x.t === 'speak' || x.t === 'write' ? 50 : 100) ? 'sai' : ''}"><td>${i + 1}</td><td>${SKILLS[x.sk] || ''}<br><small class="muted">${TYPE[x.t] || ''}</small></td><td>${esc(x.q)}</td><td>${x.a == null && x.t !== 'speak' ? '<small class="muted">(bài nộp trước khi có mục này)</small>' : ans(x)}</td><td>${esc(x.c ?? '')}</td><td>${mark(x)}</td></tr>`).join('')}</table>` : '<p class="muted">Lần nộp này không có chi tiết từng câu.</p>'}
  </div>`;
  const sel = $('.lan', td); if (sel) sel.onchange = e => showDetail(td, rs, +e.target.value);
}

// ---- Phat am ca lop ----
function viewPron() {
  const m = {};
  T.data.results.forEach(r => (r.speak || []).forEach(s => { const o = m[s.word] = m[s.word] || { sum: 0, n: 0, bad: 0 }; o.sum += s.pct; o.n++; if (s.pct < 50) o.bad++; }));
  const rows = Object.entries(m).map(([w, o]) => ({ w, avg: Math.round(o.sum / o.n), bad: o.bad, n: o.n })).sort((a, b) => a.avg - b.avg);
  $('#view').innerHTML = `<div class="card"><p>Các từ cả lớp đọc chưa tốt nhất nằm ở đầu bảng, cô có thể luyện lại trên lớp.</p></div>
    <table><tr><th>Từ / câu</th><th>Điểm TB</th><th>Số lượt "Cần luyện"</th><th>Số lượt đọc</th></tr>${rows.map(r => `<tr><td>${esc(r.w)}</td><td class="${r.avg >= 80 ? 'good' : r.avg >= 50 ? '' : 'bad'}">${r.avg}%</td><td>${r.bad}</td><td>${r.n}</td></tr>`).join('') || '<tr><td colspan="4" class="muted">Chưa có dữ liệu</td></tr>'}</table>`;
}

// ---- Xep tang (sau bai tong ket Unit) ----
const ORDER = ['nen', 'vung', 'vuon'];
function viewTiers() {
  const { students } = T.data, log = (T.data.tierLog || []).slice().sort((a, b) => a.time < b.time ? 1 : -1);
  const days = 7, since = Date.now() - days * 864e5, recent = log.filter(x => new Date(x.time) >= since && x.nguon === 'Tự động');
  const up = recent.filter(x => ORDER.indexOf(x.moi) > ORDER.indexOf(x.cu)).length, down = recent.filter(x => ORDER.indexOf(x.moi) < ORDER.indexOf(x.cu)).length;
  const lastChange = (stt, k) => log.find(x => x.stt == stt && x.k === k);
  const cell = (s, k) => {
    const cur = (s.tiers || {})[k]; if (!cur) return '<td class="muted">chưa có</td>';
    const l = lastChange(s.stt, k), arrow = l && l.cu ? `<br><small class="${ORDER.indexOf(l.moi) > ORDER.indexOf(l.cu) ? 'good' : 'bad'}">${TIERS[l.cu]} → ${TIERS[l.moi]} (${new Date(l.time).toLocaleDateString('vi-VN')})</small>` : '';
    return `<td><select data-stt="${s.stt}" data-k="${k}" data-cur="${cur}">${ORDER.map(o => `<option value="${o}" ${o === cur ? 'selected' : ''}>${TIERS[o]}</option>`).join('')}</select>${arrow}</td>`;
  };
  const NG = { 'Tự động': 'tier vung', 'Cô chỉnh': 'tier vuon', 'Đầu vào': 'tier nen' };
  $('#view').innerHTML = `<div class="card"><p><b>Máy tự cập nhật tầng</b> ngay khi học sinh nộp <b>Bài tổng kết Unit</b>, theo từng kỹ năng: từ 8 điểm lên một tầng, dưới 5 điểm xuống một tầng, còn lại giữ nguyên.</p>
    <p>${days} ngày qua máy đã đổi: <b class="good">${up}</b> lượt lên tầng, <b class="bad">${down}</b> lượt xuống tầng.</p>
    <p class="muted">Muốn chỉnh tay, cô đổi ô tầng của em đó rồi bấm Lưu. Lần chỉnh được ghi vào lịch sử bên dưới.</p>
    <button class="primary" id="apply">Lưu tầng đã chỉnh</button></div>
    <div class="scroll"><table><tr><th>STT</th><th>Họ tên</th>${Object.values(SKILLS).map(s => `<th>${s}</th>`).join('')}</tr>
    ${students.map(s => `<tr><td>${s.stt}</td><td>${esc(s.ten)}</td>${Object.keys(SKILLS).map(k => cell(s, k)).join('')}</tr>`).join('')}</table></div>
    <div class="card"><h2>Lịch sử đổi tầng lớp ${T.lop}</h2>${log.length ? `<div class="scroll"><table><tr><th>Ngày</th><th>Học sinh</th><th>Bài</th><th>Kỹ năng</th><th>Điểm</th><th>Đổi tầng</th><th>Nguồn</th></tr>
    ${log.map(x => `<tr><td>${new Date(x.time).toLocaleString('vi-VN')}</td><td>${x.stt}. ${esc(x.ten)}</td><td>${esc(x.bai ? taskName(x.bai) : '')}</td><td>${SKILLS[x.k] || esc(x.k)}</td><td>${x.diem === '' || x.diem == null ? '' : x.diem + '/10'}</td>
      <td>${x.cu ? `${TIERS[x.cu]} → ` : ''}<b class="${!x.cu ? '' : ORDER.indexOf(x.moi) > ORDER.indexOf(x.cu) ? 'good' : 'bad'}">${TIERS[x.moi] || ''}</b></td><td><span class="${NG[x.nguon] || 'tier'}">${esc(x.nguon)}</span></td></tr>`).join('')}</table></div>` : '<p class="muted">Chưa có lần đổi tầng nào.</p>'}</div>`;
  $('#apply').onclick = async () => {
    const changed = new Set([...app().querySelectorAll('select[data-k]')].filter(x => x.value !== x.dataset.cur).map(x => x.dataset.stt));
    if (!changed.size) return toast('Chưa có ô nào được chỉnh.');
    const changes = [...changed].map(stt => ({ stt: +stt, tiers: Object.fromEntries(Object.keys(SKILLS).map(k => [k, $(`select[data-stt="${stt}"][data-k="${k}"]`).value])) }));
    await api('tSetTiers', { pw: T.pw, lop: T.lop, changes }); toast(`Đã lưu tầng cho ${changes.length} em`); load();
  };
}

// ---- Muc do tu hoc theo tuan ----
function weekStart(d) { d = new Date(d); const day = (d.getDay() + 6) % 7; d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - day); return d; }
function viewSelfStudy() {
  const { students, results } = T.data;
  const now = weekStart(new Date()), weeks = [3, 2, 1, 0].map(i => new Date(now - i * 7 * 864e5));
  const lv = (subs, extra) => subs >= 2 && extra >= 1 ? ['Tích cực', 'lv good'] : subs >= 2 ? ['Đều đặn', 'lv ok'] : ['Cần nhắc', 'lv bad'];
  const counts = { 'Tích cực': 0, 'Đều đặn': 0, 'Cần nhắc': 0 };
  const rows = students.map(s => {
    const cells = weeks.map((w, wi) => {
      const end = new Date(+w + 7 * 864e5);
      const rs = results.filter(r => r.stt == s.stt && new Date(r.time) >= w && new Date(r.time) < end);
      const tasks = new Set(rs.filter(r => r.taskId !== 'TL').map(r => r.taskId));
      const extra = rs.length - tasks.size; // lan lam lai + tu luyen
      const mins = Math.round(rs.reduce((a, r) => a + (r.durationSec || 0), 0) / 60);
      const days = new Set(rs.map(r => new Date(r.time).toDateString())).size;
      const [l, c] = lv(tasks.size, extra); if (wi === 3) counts[l]++;
      return `<td><span class="${c}">${l}</span><br><small>${tasks.size} bài · ${extra} lần luyện thêm · ${mins} phút · ${days} ngày</small></td>`;
    }).join('');
    return `<tr><td>${s.stt}</td><td>${esc(s.ten)}</td>${cells}</tr>`;
  }).join('');
  $('#view').innerHTML = `<div class="card"><p><b>Tích cực:</b> nộp từ 2 bài trong tuần và có luyện thêm. <b>Đều đặn:</b> nộp từ 2 bài. <b>Cần nhắc:</b> nộp ít hơn 2 bài.</p>
    <p>Tuần này: <span class="lv good">Tích cực ${counts['Tích cực']}</span> <span class="lv ok">Đều đặn ${counts['Đều đặn']}</span> <span class="lv bad">Cần nhắc ${counts['Cần nhắc']}</span></p></div>
    <div class="scroll"><table><tr><th>STT</th><th>Họ tên</th>${weeks.map(w => `<th>Tuần từ ${w.toLocaleDateString('vi-VN')}</th>`).join('')}</tr>${rows}</table></div>`;
}

// ---- Giao bai ----
function viewAssign() {
  const list = T.data.assignments || [];
  const base = location.href.replace(/giaovien\.html.*$/, '');
  $('#view').innerHTML = `<div class="card"><p>Bật bài cần giao và chọn hạn nộp. Bài chưa bật thì học sinh thấy "Chưa mở". Gửi link bài cho lớp qua Zalo; học sinh đăng nhập xong sẽ vào thẳng bài đó, đúng tầng của mình.</p></div>
  <table><tr><th>Bài</th><th>Giao sau</th><th>Mở</th><th>Hạn nộp</th><th>Nội dung</th><th>Link gửi học sinh</th></tr>
  ${[{ id: 'DAUVAO', title: 'Kiểm tra đầu vào', after: 'Đầu năm', unit: 0 }, ...TASKS].map((t, i, all) => { const a = list.find(x => x.task === t.id); const link = base + (t.id === 'DAUVAO' ? '' : '?bai=' + t.id);
    const on = a ? a.mo !== false : t.unit <= 1;
    const hkHead = t.unit && (!all[i - 1] || (all[i - 1].hk || 0) !== t.hk) ? `<tr class="hk-row"><th colspan="6">HỌC KỲ ${t.hk}</th></tr>` : '';
    const head = hkHead + (t.unit && (!all[i - 1] || all[i - 1].unit !== t.unit) ? `<tr><th colspan="6">Unit ${t.unit}: ${esc(CONTENT.units[t.unit].title)}</th></tr>` : '');
    return `${head}<tr><td>${esc(t.title)}${t.onlyTier ? ` <span class="tier ${t.onlyTier}">chỉ tầng ${TIERS[t.onlyTier]}</span>` : ''}</td><td>${esc(t.after)}</td><td><input type="checkbox" data-mo="${t.id}" ${on ? 'checked' : ''} style="width:auto"></td><td><input type="date" data-han="${t.id}" value="${esc(a && a.han || '')}"></td><td><button data-xem="${t.id}">Xem nội dung</button></td><td><button data-copy="${esc(link)}">Sao chép link</button></td></tr>`; }).join('')}</table>
  <div class="card"><button class="primary" id="save">Lưu</button></div>`;
  app().querySelectorAll('[data-copy]').forEach(b => b.onclick = () => { navigator.clipboard.writeText(b.dataset.copy); toast('Đã sao chép link'); });
  app().querySelectorAll('[data-xem]').forEach(b => b.onclick = () => previewTask(b.dataset.xem));
  $('#save').onclick = async () => {
    const out = [{ task: 'DAUVAO' }, ...TASKS.map(t => ({ task: t.id }))].map(x => ({ task: x.task, mo: $(`[data-mo="${x.task}"]`).checked, han: $(`[data-han="${x.task}"]`).value }));
    await api('tAssign', { pw: T.pw, list: out }); toast('Đã lưu'); load();
  };
}

// ---- Xem truoc noi dung bai (giao vien xem du cac tang, co dap an) ----
// Phieu bai tap: trinh bay nhu phieu in A4, co the in tung tang hoac ca 3 tang, dap an o trang rieng.
const LET = 'ABCDEFGH';
const lines = n => '<div class="ws-lines">' + '<div></div>'.repeat(n) + '</div>';
const blank = q => /_{2,}/.test(q) ? esc(q).replace(/_{2,}/g, '<span class="ws-blank"></span>') : esc(q) + ' <span class="ws-blank"></span>';
// Chia cot dap an theo do dai: ngan thi 4 cot, vua thi 2 cot, dai thi 1 cot.
const optCols = o => { const m = Math.max(...o.map(x => String(x).length)), n = o.length; return m <= 14 ? Math.min(n, 4) : n === 3 ? (m <= 24 ? 3 : 1) : n === 4 && m <= 32 ? 2 : n === 2 && m <= 40 ? 2 : 1; };
function wsItem(it, i) {
  const no = `<b class="ws-no">${i + 1}.</b>`;
  const ps = it.passage ? `<div class="ws-passage">${esc(it.passage).replace(/\n/g, '<br>')}</div>` : '';
  const ear = it.audio ? '🎧 ' : '';
  switch (it.t) {
    case 'mcq': return `<li class="ws-q">${ps}${no}<div>${ear}${esc(it.q).replace(/_{2,}/g, '<span class="ws-blank"></span>')}<div class="ws-opts c${optCols(it.options)}">${it.options.map((o, k) => `<span><b>${LET[k]}</b>${esc(o)}</span>`).join('')}</div></div></li>`;
    case 'tf': return `<li class="ws-q">${ps}${no}<div class="ws-tfrow"><span>${ear}${esc(it.q)}</span><span class="ws-tfbox"><span class="ws-box">T</span><span class="ws-box">F</span></span></div></li>`;
    case 'gap': return `<li class="ws-q">${ps}${no}<div>${ear}${blank(it.q)}</div></li>`;
    case 'order': return `<li class="ws-q">${no}<div>${it.words.map(w => `<span class="ws-word">${esc(w)}</span>`).join('')}${lines(1)}</div></li>`;
    case 'write': { const n = Math.max(5, Math.ceil((it.maxWords || 60) / 9)); return `<li class="ws-q">${no}<div>${esc(it.prompt)} <i>(${it.minWords} – ${it.maxWords} từ)</i>${it.hints ? `<div class="ws-hint">Gợi ý: ${it.hints.map(esc).join(' · ')}</div>` : ''}${lines(n)}</div></li>`; }
    default: return `<li class="ws-q">${no}<div>${esc(it.text || it.q || '')}</div></li>`;
  }
}
// Loi dan ngan cho tung dang bai, de hoc sinh biet phai lam gi.
const DO = { mcq: 'Khoanh tròn chữ cái trước đáp án đúng.', tf: 'Đánh dấu ✓ vào ô T (đúng) hoặc F (sai).', gap: 'Điền từ thích hợp vào chỗ trống.', order: 'Sắp xếp các từ thành câu đúng rồi viết lại.', write: 'Viết bài theo yêu cầu, chú ý chính tả và dấu câu.', speak: 'Đọc to mỗi từ / câu 3 lần, mỗi lần đọc xong đánh dấu một ô.' };
function wsSpeak(items) {
  return `${(vi => `<table class="ws-speak"><tr><th style="width:8mm">#</th><th>Từ / câu</th>${vi ? '<th>Nghĩa</th>' : ''}<th>Đọc to 3 lần</th></tr>${items.map((it, i) => `<tr><td>${i + 1}</td><td><b>${esc(it.text)}</b></td>${vi ? `<td>${esc(it.vi || '')}</td>` : ''}<td class="ws-ticks">☐ ☐ ☐</td></tr>`).join('')}</table>`)(items.some(it => it.vi))}`;
}
function wsKeyItem(it, i) {
  const n = i + 1;
  switch (it.t) {
    case 'mcq': return `${n}. ${LET[it.a]} (${esc(it.options[it.a])})`;
    case 'tf': return `${n}. ${it.a ? 'T' : 'F'}`;
    case 'gap': return `${n}. ${esc((it.a || []).join(' / '))}`;
    case 'order': return `${n}. ${esc(it.a)}`;
    case 'speak': return '';
    case 'write': return `${n}. Bài viết: cô chấm theo tiêu chí trên web.`;
    default: return '';
  }
}
// Mot "khoi" = mot phan bai (intro, doan van, bai nghe, cau hoi). Tra ve { html, key }.
function wsBlock(title, b, ex) {
  const items = Array.isArray(b) ? b : b.items || [];
  const speakOnly = items.length && items.every(it => it.t === 'speak');
  const listen = b.script || items.some(it => it.audio);
  const types = [...new Set(items.map(it => it.t))], pts = items.length;
  const doTxt = types.map(t => DO[t]).filter(Boolean).join(' ');
  const head = `<h3 class="ws-ex"><span>Exercise ${ex}.</span> ${esc(title || '')} <em>(${pts} câu)</em></h3><p class="ws-do">${listen ? '🎧 Nghe bài (trên web hoặc cô đọc). ' : ''}${esc(doTxt)}</p>${b.intro ? `<p class="ws-intro">${esc(b.intro)}</p>` : ''}`;
  const passage = b.passage ? `<div class="ws-passage">${esc(b.passage).replace(/\n/g, '<br>')}</div>` : '';
  const body = speakOnly ? wsSpeak(items) : `<ol class="ws-list">${items.map(wsItem).join('')}</ol>`;
  const key = items.map(wsKeyItem).filter(Boolean);
  const script = b.script ? b.script : items.filter(it => it.audio).map((it, i) => `${i + 1}. ${it.audio}`);
  return {
    html: `<section class="ws-block">${head}${passage}${body}</section>`,
    key: (key.length || script.length) ? `<div class="ws-keyblock"><b>Exercise ${ex}.</b> <span class="ws-keygrid">${key.map(k => `<span>${k}</span>`).join('')}</span>${script.length ? `<div class="ws-script"><i>Bài nghe:</i> ${script.map(esc).join(' / ')}</div>` : ''}</div>` : ''
  };
}
function wsSheet({ title, sub, tier, blocks }) {
  const parts = blocks.map((x, i) => wsBlock(x.title, x.b, i + 1));
  const sheet = `<article class="ws-sheet">
    <header class="ws-top"><div>THCS Nguyễn Công Trứ · Tiếng Anh 6 Global Success</div><div>${tier ? `<span class="tier">Tầng ${TIERS[tier]}</span>` : ''}</div></header>
    <div class="ws-head"><div><h1 class="ws-title">PHIẾU BÀI TẬP</h1><p class="ws-sub">${esc(title)}${sub ? ` <small>· ${esc(sub)}</small>` : ''}</p></div><div class="ws-score">ĐIỂM</div></div>
    <div class="ws-info"><span>Họ và tên: <i></i></span><span>Lớp: <i></i></span><span>Ngày: <i></i></span></div>
    ${parts.map(p => p.html).join('')}
    <footer class="ws-foot"><span>Làm xong, em luyện lại trên web bao nhiêu lần cũng được.</span><span>Chữ ký phụ huynh: ..................................</span></footer></article>`;
  const key = `<h3 class="ws-keytier">${tier ? `Tầng ${TIERS[tier]}` : 'Đáp án'}</h3>${parts.map(p => p.key).join('') || '<p class="ws-intro">Phần này không có đáp án cố định (luyện nói, cô chấm bài viết).</p>'}`;
  return { sheet, key, title };
}
function wsBuild(id, only) {
  const tiers = only ? [only] : TIER_ORDER;
  if (id === 'DAUVAO') {
    const e = CONTENT.entry;
    return [wsSheet({ title: e.title, sub: 'Đầu năm học', tier: '', blocks: Object.entries(e.sections).map(([k, v]) => ({ title: SKILLS[k], b: v })) })];
  }
  const t = TASKS.find(x => x.id === id), title = `Unit ${t.unit}: ${CONTENT.units[t.unit].title} · ${t.title}`;
  if (t.sections) return tiers.map(r => wsSheet({ title, sub: t.after, tier: r, blocks: Object.entries(t.sections).filter(([, x]) => x[r]).map(([k, x]) => ({ title: SKILLS[k], b: x[r] })) }));
  return tiers.filter(r => t.tiers[r]).map(r => wsSheet({ title, sub: t.after, tier: r, blocks: [{ title: '', b: t.tiers[r] }] }));
}
function previewTask(id) {
  const t = TASKS.find(x => x.id === id);
  const avail = id === 'DAUVAO' ? [] : TIER_ORDER.filter(r => t.sections ? Object.values(t.sections).some(x => x[r]) : t.tiers[r]);
  const m = document.createElement('div'); m.className = 'modal ws-modal';
  m.innerHTML = `<div class="card pv"><div class="pv-head no-print"><b>Phiếu bài tập</b>
      ${avail.length > 1 ? `<label class="ws-ctl">Tầng <select id="wsTier"><option value="">Cả ${avail.length} tầng</option>${avail.map(r => `<option value="${r}">${TIERS[r]}</option>`).join('')}</select></label>` : ''}
      <label class="ws-ctl"><input type="checkbox" id="wsKey" checked style="width:auto;display:inline"> Kèm đáp án</label>
      <button class="primary" id="wsPrint">🖨️ In A4</button><button id="pvClose">Đóng</button></div>
    <p class="muted no-print">Mỗi tầng là một trang A4 riêng, đáp án các tầng gom ở trang cuối. Học sinh trên web chỉ thấy đúng tầng của mình.</p><div id="wsBody"></div></div>`;
  document.body.append(m);
  const draw = () => {
    const sel = $('#wsTier', m)?.value || '', withKey = $('#wsKey', m).checked;
    const ws = wsBuild(id, sel);
    // Dap an cua moi tang gom vao mot trang cuoi cho do ton giay.
    $('#wsBody', m).innerHTML = ws.map(x => x.sheet).join('') + (withKey ? `<article class="ws-sheet ws-key"><header class="ws-top"><div>ĐÁP ÁN · ${esc(ws[0].title)}</div><div>Dành cho giáo viên</div></header>${ws.map(x => x.key).join('')}</article>` : '');
  };
  draw();
  if ($('#wsTier', m)) $('#wsTier', m).onchange = draw;
  $('#wsKey', m).onchange = draw;
  $('#wsPrint', m).onclick = () => { document.body.classList.add('ws-printing'); window.print(); };
  window.onafterprint = () => document.body.classList.remove('ws-printing');
  m.onclick = e => { if (e.target === m) m.remove(); };
  $('#pvClose', m).onclick = () => m.remove();
}

(async () => { if (sessionStorage.tpw) { T.pw = sessionStorage.tpw; return load(); } login(); })();
