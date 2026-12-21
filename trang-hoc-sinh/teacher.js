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
const TASKS = Object.entries(CONTENT.units[1].tasks).map(([id, t]) => ({ id, ...t }));
const taskName = id => id === 'DAUVAO' ? 'Kiểm tra đầu vào' : id === 'TL' ? 'Tự luyện' : (TASKS.find(t => t.id === id)?.title || id);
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
  const opts = [['DAUVAO', 'Kiểm tra đầu vào'], ...TASKS.map(t => [t.id, t.title])].map(([id, n]) => `<option value="${id}" ${id === sel ? 'selected' : ''}>${esc(n)}</option>`).join('');
  const isWrite = sel === 'U1-B5' || sel === 'U1-TK' || sel === 'DAUVAO';
  const rows = students.map(s => {
    const rs = first(results, s.stt, sel);
    if (!rs.length) return { s, html: `<tr><td>${s.stt}</td><td>${esc(s.ten)}</td><td colspan="5" class="muted">Chưa nộp</td></tr>`, flag: 0 };
    const best = rs.reduce((a, b) => b.score > a.score ? b : a), last = rs[rs.length - 1];
    const dev = rs.some(r => sameDevice(results, r));
    const w = last.writing; const need = w && w.flagged;
    const ap = last.approved;
    const writing = w ? `<details><summary>Xem bài viết ${need ? '<b class="bad">(cần cô xem)</b>' : ''}</summary><p><b>Bản đầu:</b> ${esc(w.v1)}</p><p><b>Bản đã sửa:</b> ${esc(w.v2)}</p><p class="muted">Máy: ${w.aiScore}/10. ${esc(w.aiComment || '')}</p>${w.report ? reportHtml(w.report, w.aiScore) : ''}</details>` : '';
    const approve = isWrite && w ? `<input class="diem" data-id="${last.id}" value="${ap ? ap.diem : w.aiScore}" style="width:60px;display:inline"> <input class="nx" data-id="${last.id}" value="${esc(ap ? ap.nhanxet : '')}" placeholder="Nhận xét" style="display:inline;width:180px"> ${ap ? '<span class="good">Đã duyệt</span>' : `<button class="ok1" data-id="${last.id}">Đồng ý</button>`}` : '';
    return { s, flag: need ? 2 : dev ? 1 : 0, approved: !!ap, id: last.id, w, html: `<tr class="${need || dev ? 'flag' : ''}"><td>${s.stt}</td><td>${esc(s.ten)}${dev ? '<br><small class="bad">Cùng máy với bạn khác trong 30 phút</small>' : ''}</td>
      <td>${rs[0].score}</td><td>${best.score}</td><td>${rs.length}</td><td>${new Date(last.time).toLocaleString('vi-VN')}</td><td>${writing}${approve}</td></tr>` };
  }).sort((a, b) => b.flag - a.flag);
  const pending = rows.filter(r => r.w && !r.approved && r.flag < 2);
  $('#view').innerHTML = `<div class="card"><label>Bài <select id="task">${opts}</select></label>
    ${isWrite ? `<button class="primary" id="all">Duyệt tất cả bài còn lại (${pending.length})</button> <small class="muted">Bài "cần cô xem" không được duyệt hàng loạt.</small>` : ''}</div>
    <div class="scroll"><table><tr><th>STT</th><th>Họ tên</th><th>Lần đầu</th><th>Cao nhất</th><th>Số lần</th><th>Nộp gần nhất</th><th>${isWrite ? 'Bài viết và duyệt' : ''}</th></tr>${rows.map(r => r.html).join('')}</table></div>`;
  $('#task').onchange = e => { T.task = e.target.value; render(); };
  const collect = id => ({ id, diem: +$(`.diem[data-id="${id}"]`).value, nhanxet: $(`.nx[data-id="${id}"]`).value });
  app().querySelectorAll('.ok1').forEach(b => b.onclick = async () => { await api('tApprove', { pw: T.pw, items: [collect(b.dataset.id)] }); toast('Đã duyệt'); load(); });
  if ($('#all')) $('#all').onclick = async () => { if (!pending.length) return; await api('tApprove', { pw: T.pw, items: pending.map(r => collect(r.id)) }); toast(`Đã duyệt ${pending.length} bài`); load(); };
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
  const { students, results } = T.data;
  const tk = T.tk || 'U1-TK';
  const proposals = students.map(s => {
    const r = results.find(x => x.stt == s.stt && x.taskId === tk);
    const cur = s.tiers || {}; const next = { ...cur };
    if (r && r.skillScores) for (const [k, v] of Object.entries(r.skillScores)) {
      const i = ORDER.indexOf(cur[k]); if (i < 0) continue;
      next[k] = v >= 8 ? ORDER[Math.min(2, i + 1)] : v < 5 ? ORDER[Math.max(0, i - 1)] : cur[k];
    }
    return { s, r, cur, next };
  });
  const cell = (p, k) => {
    if (!p.cur[k]) return '<td class="muted">chưa có</td>';
    const ch = p.next[k] !== p.cur[k];
    return `<td>${p.r ? p.r.skillScores[k] + '/10<br>' : ''}<select data-stt="${p.s.stt}" data-k="${k}">${ORDER.map(o => `<option value="${o}" ${o === p.next[k] ? 'selected' : ''}>${TIERS[o]}</option>`).join('')}</select>${ch ? `<br><small class="${ORDER.indexOf(p.next[k]) > ORDER.indexOf(p.cur[k]) ? 'good' : 'bad'}">${TIERS[p.cur[k]]} → ${TIERS[p.next[k]]}</small>` : ''}</td>`;
  };
  const up = proposals.reduce((n, p) => n + Object.keys(p.next).filter(k => ORDER.indexOf(p.next[k]) > ORDER.indexOf(p.cur[k])).length, 0);
  const down = proposals.reduce((n, p) => n + Object.keys(p.next).filter(k => ORDER.indexOf(p.next[k]) < ORDER.indexOf(p.cur[k])).length, 0);
  $('#view').innerHTML = `<div class="card"><p>Đề xuất dựa trên <b>Bài tổng kết Unit</b>: từ 8 điểm lên một tầng, dưới 5 điểm xuống một tầng. Cô sửa ô nào cũng được, rồi bấm Áp dụng.</p>
    <p>Đề xuất: <b class="good">${up}</b> lượt lên tầng, <b class="bad">${down}</b> lượt xuống tầng.</p><button class="primary" id="apply">Áp dụng tầng mới cho lớp ${T.lop}</button></div>
    <div class="scroll"><table><tr><th>STT</th><th>Họ tên</th>${Object.values(SKILLS).map(s => `<th>${s}</th>`).join('')}</tr>
    ${proposals.map(p => `<tr><td>${p.s.stt}</td><td>${esc(p.s.ten)}${p.r ? '' : '<br><small class="muted">chưa làm bài tổng kết</small>'}</td>${Object.keys(SKILLS).map(k => cell(p, k)).join('')}</tr>`).join('')}</table></div>`;
  $('#apply').onclick = async () => {
    const changes = students.filter(s => s.tiers).map(s => ({ stt: s.stt, tiers: Object.fromEntries(Object.keys(SKILLS).map(k => [k, $(`select[data-stt="${s.stt}"][data-k="${k}"]`).value])) }));
    await api('tSetTiers', { pw: T.pw, lop: T.lop, changes }); toast('Đã cập nhật tầng'); load();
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
  ${[{ id: 'DAUVAO', title: 'Kiểm tra đầu vào', after: 'Đầu năm' }, ...TASKS].map(t => { const a = list.find(x => x.task === t.id) || {}; const link = base + (t.id === 'DAUVAO' ? '' : '?bai=' + t.id);
    return `<tr><td>${esc(t.title)}</td><td>${esc(t.after)}</td><td><input type="checkbox" data-mo="${t.id}" ${a.mo !== false ? 'checked' : ''} style="width:auto"></td><td><input type="date" data-han="${t.id}" value="${esc(a.han || '')}"></td><td><button data-xem="${t.id}">Xem nội dung</button></td><td><button data-copy="${esc(link)}">Sao chép link</button></td></tr>`; }).join('')}</table>
  <div class="card"><button class="primary" id="save">Lưu</button></div>`;
  app().querySelectorAll('[data-copy]').forEach(b => b.onclick = () => { navigator.clipboard.writeText(b.dataset.copy); toast('Đã sao chép link'); });
  app().querySelectorAll('[data-xem]').forEach(b => b.onclick = () => previewTask(b.dataset.xem));
  $('#save').onclick = async () => {
    const out = [{ task: 'DAUVAO' }, ...TASKS.map(t => ({ task: t.id }))].map(x => ({ task: x.task, mo: $(`[data-mo="${x.task}"]`).checked, han: $(`[data-han="${x.task}"]`).value }));
    await api('tAssign', { pw: T.pw, list: out }); toast('Đã lưu'); load();
  };
}

// ---- Xem truoc noi dung bai (giao vien xem du cac tang, co dap an) ----
function itemHtml(it, i) {
  const n = '', ex = it.explain ? `<br><small class="muted">Giải thích: ${esc(it.explain)}</small>` : '';
  const au = it.audio ? `<div class="muted">🔊 Máy đọc: “${esc(it.audio)}”</div>` : '';
  const ps = it.passage ? `<div class="pv-passage">${esc(it.passage).replace(/\n/g, '<br>')}</div>` : '';
  switch (it.t) {
    case 'speak': return `<li>${n}${it.emoji || ''} Đọc to: <b>${esc(it.text)}</b>${it.vi ? ` <span class="muted">(${esc(it.vi)})</span>` : ''}</li>`;
    case 'mcq': return `<li>${ps}${au}${n}${esc(it.q)}<br>${it.options.map((o, k) => k === it.a ? `<span class="good">✔ ${esc(o)}</span>` : esc(o)).join(' · ')}${ex}</li>`;
    case 'tf': return `<li>${ps}${au}${n}${esc(it.q)} <span class="good">→ ${it.a ? 'True' : 'False'}</span>${ex}</li>`;
    case 'gap': return `<li>${ps}${au}${n}${esc(it.q)} <span class="good">→ ${esc((it.a || []).join(' / '))}</span>${ex}</li>`;
    case 'order': return `<li>${n}Sắp xếp: ${esc(it.words.join(' / '))} <span class="good">→ ${esc(it.a)}</span></li>`;
    case 'write': return `<li>${n}Viết: ${esc(it.prompt)} <span class="muted">(${it.minWords} đến ${it.maxWords} từ)</span>${it.hints ? `<br><small class="muted">Gợi ý: ${esc(it.hints.join(' | '))}</small>` : ''}</li>`;
    default: return `<li>${n}${esc(JSON.stringify(it))}</li>`;
  }
}
function blockHtml(title, b) {
  const items = Array.isArray(b) ? b : b.items || [];
  return `<div class="pv-block"><h3>${title}</h3>${b.intro ? `<p class="muted">${esc(b.intro)}</p>` : ''}${b.passage ? `<div class="pv-passage">${esc(b.passage).replace(/\n/g, '<br>')}</div>` : ''}${b.script ? `<div class="pv-passage"><b>Bài nghe:</b><br>${b.script.map(esc).join('<br>')}</div>` : ''}<ol class="pv-list">${items.map(itemHtml).join('')}</ol></div>`;
}
function previewTask(id) {
  let title, body = '';
  if (id === 'DAUVAO') {
    const e = CONTENT.entry; title = e.title;
    body = Object.entries(e.sections).map(([k, v]) => blockHtml(SKILLS[k], v)).join('');
  } else {
    const t = TASKS.find(x => x.id === id); title = t.title + ' · ' + t.after;
    if (t.sections) body = Object.entries(t.sections).map(([k, tiers]) => `<h2>${SKILLS[k]}</h2>` + TIER_ORDER.filter(r => tiers[r]).map(r => blockHtml('Tầng ' + TIERS[r], tiers[r])).join('')).join('');
    else body = TIER_ORDER.filter(r => t.tiers[r]).map(r => blockHtml('Tầng ' + TIERS[r], t.tiers[r])).join('');
  }
  const m = document.createElement('div'); m.className = 'modal';
  m.innerHTML = `<div class="card pv"><div class="pv-head"><h2>${esc(title)}</h2><button id="pvClose">Đóng</button></div><p class="muted">Đây là bản xem của cô, có đáp án. Học sinh chỉ thấy đúng tầng của mình và không thấy đáp án.</p>${body}</div>`;
  document.body.append(m);
  m.onclick = e => { if (e.target === m) m.remove(); };
  m.querySelector('#pvClose').onclick = () => m.remove();
}

(async () => { if (sessionStorage.tpw) { T.pw = sessionStorage.tpw; return load(); } login(); })();
