// ====== Cau hinh ======
// Dan link Web App cua Apps Script vao day sau khi trien khai (Buoc 3). De trong = che do thu (du lieu luu tren may).
const API_URL = window.API_URL || '';
const DEMO = !API_URL;

// ====== Tien ich ======
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s).toLowerCase().replace(/[’']/g, "'").replace(/[.,!?;:"]/g, ' ').replace(/\s+/g, ' ').trim();
const deviceId = localStorage.dev || (localStorage.dev = Math.random().toString(36).slice(2, 10));
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function lev(a, b) {
  const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, (_, i) => [i, ...Array(n).fill(0)]);
  for (let j = 1; j <= n; j++) d[0][j] = j;
  for (let i = 1; i <= m; i++) for (let j = 1; j <= n; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[m][n];
}
function level(p) { return p >= 80 ? ['Tốt', 'good'] : p >= 50 ? ['Đạt', 'ok'] : ['Cần luyện thêm', 'bad']; }

// ====== Goi may chu ======
async function api(action, data = {}) {
  if (DEMO) return DemoServer[action](data);
  const res = await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action, ...data }) });
  const j = await res.json();
  if (j.error) throw new Error(j.error);
  return j;
}

// ====== Doc va nghe ======
let voices = [];
function loadVoices() { voices = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)); }
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
// File am thanh Kokoro TTS (giong Anh My af_heart, toc do 0.88) tao san trong thu muc audio/.
// Cau nao chua co file thi dung giong doc cua trinh duyet.
let AUD = window.AUD_INDEX || {}, player = null;
function say(text, slow) {
  if (AUD[text]) {
    if (player) player.pause();
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    player = new Audio('audio/' + AUD[text]); player.preservesPitch = true; player.playbackRate = slow ? 0.75 : 1;
    return player.play().catch(() => {});
  }
  if (!('speechSynthesis' in window)) return alertBox('Máy này không đọc được tiếng. Em thử Chrome nhé.');
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  // Du phong: giong Anh My cua trinh duyet.
  u.lang = 'en-US'; u.rate = slow ? 0.65 : 0.85;
  const gb = voices.filter(v => /en[-_]US/i.test(v.lang));
  const pref = ['Google US English', 'Aria', 'Jenny', 'Samantha', 'Ava'];
  const v = pref.map(n => gb.find(v => v.name.includes(n))).find(Boolean) || gb[0] || voices[0]; if (v) u.voice = v;
  speechSynthesis.speak(u);
}
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

// Ghi am: em bam de bat dau, doc xong tu bam Dung. Het gio thi may tu dung.
// Gioi han: tu/cum tu 10 giay, cau 20 giay, bai noi dai 1 phut (co the dat rieng bang it.sec).
function recLimit(it) {
  if (it.sec) return it.sec;
  const n = norm(it.text).split(' ').filter(Boolean).length;
  return n <= 3 && !/[.?!]/.test(it.text) ? 10 : n <= 25 ? 20 : 60;
}
function listen(limitSec, onTick) {
  return new Promise(async (resolve, reject) => {
    if (!SR) return reject(new Error('Trình duyệt này chưa nhận diện được giọng nói. Em mở bằng Chrome trên điện thoại Android hoặc máy tính nhé.'));
    let rec, chunks = [], stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      rec = new MediaRecorder(stream); rec.ondataavailable = e => chunks.push(e.data); rec.start();
    } catch (e) { /* khong ghi duoc thi van cham */ }
    const segs = []; // cac doan may da nghe xong, moi doan co nhieu cach nghe
    let r, done = false, wanted = true, lastErr = null, left = limitSec;
    const alts = () => { if (!segs.length) return []; const out = []; for (let k = 0; k < 5; k++) out.push(segs.map(g => g[Math.min(k, g.length - 1)]).join(' ').trim()); return [...new Set(out)]; };
    const finish = () => {
      if (done) return; done = true; wanted = false; clearInterval(timer);
      try { r.stop(); } catch (e) {}
      const stop = () => { if (stream) stream.getTracks().forEach(t => t.stop()); };
      const res = { alts: alts(), err: segs.length ? null : lastErr };
      if (rec && rec.state !== 'inactive') { rec.onstop = () => { stop(); res.audio = URL.createObjectURL(new Blob(chunks)); resolve(res); }; rec.stop(); }
      else { stop(); resolve(res); }
    };
    const start = () => {
      r = new SR(); r.lang = 'en-US'; r.continuous = true; r.interimResults = false; r.maxAlternatives = 5;
      r.onresult = e => { for (let i = e.resultIndex; i < e.results.length; i++) if (e.results[i].isFinal) segs.push(Array.from(e.results[i]).map(a => a.transcript)); };
      r.onerror = e => { lastErr = e.error; if (e.error === 'not-allowed' || e.error === 'service-not-allowed') finish(); };
      // Dien thoai hay tu tat khi em ngung mot chut: con gio thi nghe tiep.
      r.onend = () => { if (wanted && left > 0) { try { start(); } catch (e) { finish(); } } else finish(); };
      r.start();
    };
    const timer = setInterval(() => { left--; onTick && onTick(left); if (left <= 0) { clearInterval(timer); listen.stop(); } }, 1000);
    onTick && onTick(left);
    start();
    listen.stop = () => { wanted = false; try { r.stop(); } catch (e) { finish(); } setTimeout(finish, 1500); };
  });
}
// Diem phat am = % tu cua cau mau ma may nghe ra (cho phep sai 1 chu voi tu dai).
function speechScore(target, alts) {
  const tw = norm(target).split(' ');
  let best = { pct: 0, heard: '', marks: tw.map(() => false) };
  for (const alt of alts) {
    const hw = norm(alt).replace(/-/g, ' ').split(' ');
    const marks = tw.map(w => hw.some(h => h === w || (w.length > 4 && lev(h, w) <= 1)));
    const pct = Math.round(100 * marks.filter(Boolean).length / tw.length);
    if (pct > best.pct) best = { pct, heard: alt, marks };
  }
  return best;
}

// ====== Trang thai ======
let S = { user: null, data: null };
const app = () => $('#app');
function ask(msg) {
  return new Promise(res => {
    const d = document.createElement('div'); d.className = 'modal';
    d.innerHTML = `<div class="card narrow"><p>${esc(msg)}</p><div class="row"><button id="mNo">Không</button><button class="primary" id="mYes">Đồng ý</button></div></div>`;
    document.body.append(d);
    d.querySelector('#mYes').onclick = () => { d.remove(); res(true); };
    d.querySelector('#mNo').onclick = () => { d.remove(); res(false); };
  });
}
function alertBox(msg) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = msg; document.body.append(d); setTimeout(() => d.remove(), 4000); }

// ====== Dang nhap ======
async function showLogin() {
  // Chi nhap ma 4 so: may tra ve dung ten cua em de em xac nhan, khong hien danh sach ca lop.
  app().innerHTML = `
    <div class="card narrow">
      <h1>Luyện Tiếng Anh 6</h1>
      <p class="muted">Global Success · Nghe · Nói · Đọc · Viết</p>
      ${DEMO ? '<p class="demo">Bản chạy thử: dữ liệu chỉ lưu trên máy này. Thử mã 6105 (lớp 6/1, số thứ tự 5). <a href="giaovien.html">Mở trang giáo viên</a> (mật khẩu 1234).</p>' : ''}
      <label>Mã 4 số của em<input id="ma" inputmode="numeric" maxlength="4" placeholder="Ví dụ 6105" autocomplete="off"></label>
      <p class="muted">Mã gồm 2 số của lớp và 2 số thứ tự. Ví dụ lớp 6/1, số thứ tự 5 thì mã là 6105.</p>
      <button id="go" class="primary big">Tiếp tục</button>
    </div>`;
  const go = async () => {
    const ma = $('#ma').value.trim();
    if (!/^\d{4}$/.test(ma)) return alertBox('Em nhập đủ 4 số nhé.');
    $('#go').disabled = true;
    try {
      const d = await api('login', { ma }), st = d.student;
      app().innerHTML = `<div class="card narrow center"><h1>Chào em!</h1>
        <p>Em là <b>${esc(st.ten)}</b>, lớp ${esc(st.lop)}, số thứ tự ${esc(st.stt)} đúng không?</p>
        <button id="yes" class="primary big">Đúng, vào học</button><button id="no" class="link">Không phải em, nhập lại mã</button></div>`;
      $('#yes').onclick = () => { S.user = { lop: st.lop, stt: st.stt, ma }; S.data = d; sessionStorage.user = JSON.stringify(S.user); route(); };
      $('#no').onclick = showLogin;
    } catch (err) { alertBox(err.message); $('#go').disabled = false; }
  };
  $('#go').onclick = go;
  $('#ma').onkeydown = e => { if (e.key === 'Enter') go(); };
}
async function refresh() { S.data = await api('login', S.user); }

// ====== Trang chu ======
function route() {
  const q = new URLSearchParams(location.search);
  const bai = q.get('bai');
  if (!S.data.student.tiers) return showEntry();
  if (bai) { history.replaceState(null, '', location.pathname); return startTask(bai); }
  showHome();
}
function tierBadge(skill) { const t = S.data.student.tiers?.[skill]; return t ? `<span class="tier ${t}">${SKILLS[skill]}: ${TIERS[t]}</span>` : ''; }

// Tim bai o bat ky Unit nao (ma bai khong trung nhau, vi du U3-B2).
function findTask(id) {
  for (const [u, U] of Object.entries(CONTENT.units)) if (U.tasks[id]) return { ...U.tasks[id], id, unit: +u };
  return null;
}
const isOpen = (id, unit) => { const a = (S.data.assignments || []).find(x => x.task === id); return a ? a.mo !== false : unit <= 1; };
// Bai luyen them chi danh cho mot tang (onlyTier): chi hien voi em dung tang do.
const visibleFor = (t, st) => !t.onlyTier || (st.tiers && st.tiers[t.skill] === t.onlyTier);
function showHome() {
  const st = S.data.student, res = S.data.results || {}, asg = S.data.assignments || [];
  const units = Object.keys(CONTENT.units).map(Number).sort((a, b) => a - b);
  // Mac dinh mo Unit moi nhat co bai dang mo.
  if (!S.unit || !CONTENT.units[S.unit]) S.unit = units.filter(u => Object.keys(CONTENT.units[u].tasks).some(id => isOpen(id, u))).pop() || units[0];
  const unit = S.unit, U = CONTENT.units[unit];
  const cards = Object.entries(U.tasks).filter(([, t]) => visibleFor(t, st)).map(([id, t]) => {
    const r = res[id], a = asg.find(x => x.task === id);
    const open = isOpen(id, unit);
    const skillTier = t.skill === 'tongket' ? '' : `<span class="tier ${st.tiers[t.skill]}">${TIERS[st.tiers[t.skill]]}</span>`;
    const status = r ? `<span class="ok">Đã làm ${r.attempts} lần · cao nhất ${r.best}/10${r.approved != null && r.approved !== '' ? ` · cô duyệt ${r.approved}` : ''}</span>` : '<span class="muted">Chưa làm</span>';
    const locked = t.once && r;
    return `<div class="task ${locked ? 'locked' : ''}">
      <div><b>${esc(t.title)}</b> ${skillTier}<br><small class="muted">${SKILLS[t.skill] || 'Tổng kết'} · ${esc(t.after)}${a && a.han ? ' · Hạn: ' + esc(a.han) : ''}</small><br>${status}
      ${r && r.nhanxet ? `<div class="comment">Cô nhận xét: ${esc(r.nhanxet)}</div>` : ''}</div>
      <div class="acts">${r ? `<button data-xem="${id}">Xem lại bài</button>` : ''}${open && !locked ? `<button data-task="${id}">${r ? 'Luyện lại' : 'Làm bài'}</button>` : locked ? '<small>Đã nộp</small>' : r ? '' : '<small>Chưa mở</small>'}</div>
    </div>`;
  }).join('');
  const weak = S.data.weakWords || [];
  app().innerHTML = `
    <div class="top"><div><b>${esc(st.ten)}</b> · Lớp ${esc(st.lop)}</div><button class="link" id="out">Đổi tài khoản</button></div>
    <div class="card"><div class="tiers">${Object.keys(SKILLS).map(tierBadge).join('')}</div>
      <p class="muted">Tầng của em được xếp lại sau mỗi bài tổng kết Unit.</p>${res.DAUVAO ? '<button data-xem="DAUVAO">Xem lại bài kiểm tra đầu vào</button>' : ''}</div>
    ${units.length > 1 ? (hks => hks.map(h => `<div class="tabs units">${hks.length > 1 ? `<span class="hk-lbl">Học kỳ ${h}</span>` : ''}${units.filter(u => (CONTENT.units[u].hk || 1) === h).map(u => `<button data-unit="${u}" class="${u === unit ? 'on' : ''}">Unit ${u}</button>`).join('')}</div>`).join(''))([...new Set(units.map(u => CONTENT.units[u].hk || 1))].sort()) : ''}
    <h2>Unit ${unit}: ${esc(U.title)}</h2>
    <div class="tasks">${cards}</div>
    <h2>Tự luyện</h2>
    <div class="card">${weak.length ? `<p>Từ em cần luyện thêm: ${weak.map(w => `<span class="chip">${esc(w)}</span>`).join(' ')}</p><button id="tl" class="primary">Luyện các từ này</button>` : '<p class="muted">Chưa có từ cần luyện. Làm bài Nói để máy tìm từ em cần luyện thêm.</p>'}
      <p class="muted">Em có thể làm lại bất kỳ bài nào, bao nhiêu lần cũng được.</p></div>`;
  $('#out').onclick = () => { sessionStorage.removeItem('user'); S = { user: null, data: null }; showLogin(); };
  app().querySelectorAll('[data-task]').forEach(b => b.onclick = () => startTask(b.dataset.task));
  app().querySelectorAll('[data-xem]').forEach(b => b.onclick = () => reviewTask(b.dataset.xem, b));
  app().querySelectorAll('[data-unit]').forEach(b => b.onclick = () => { S.unit = +b.dataset.unit; showHome(); });
  if ($('#tl')) $('#tl').onclick = () => runItems({ id: 'TL', title: 'Tự luyện từ vựng', skill: 'noi', tier: '', intro: 'Luyện lại các từ em đọc chưa tốt.', items: weak.map(w => ({ t: 'speak', text: w })) });
}

// Xem lai bai da nop (chi xem va in, khong lam lai). May chu chi tra bai cua dung em dang dang nhap.
async function reviewTask(id, btn) {
  btn.disabled = true;
  try {
    const d = await api('myResults', { ...S.user, taskId: id }), st = S.data.student;
    if (!d.results.length) throw new Error('Không tìm thấy bài đã nộp.');
    Phieu.openAll({ ...st, tiers: d.tiers }, st.lop, d.results.sort((a, b) => a.time < b.time ? -1 : 1), d.tierLog);
  } catch (e) { alertBox('Chưa mở được bài: ' + e.message); }
  btn.disabled = false;
}

// ====== Bat dau bai ======
function startTask(id) {
  const t = findTask(id);
  if (!t || !visibleFor(t, S.data.student)) return showHome();
  S.unit = t.unit;
  if (t.skill === 'tongket') {
    if (S.data.results?.[id]) { alertBox('Em đã làm bài tổng kết này rồi.'); return showHome(); }
    const items = [];
    for (const sk of Object.keys(SKILLS)) { const sec = t.sections[sk] || {}; for (const it of (sec[S.data.student.tiers[sk]] || sec.vung || Object.values(sec)[0] || [])) items.push({ ...it, skill: sk }); }
    return runItems({ id, unit: t.unit, title: t.title, skill: 'tongket', tier: '', intro: 'Bài này làm một lần. Điểm từng kỹ năng dùng để xếp lại tầng cho Unit sau.', items, once: true });
  }
  // Thieu tang cua em thi lay tang gan nhat, khong de trang bi loi.
  let tier = S.data.student.tiers[t.skill];
  if (!t.tiers[tier]) tier = ['vung', 'nen', 'vuon'].find(k => t.tiers[k]);
  if (!tier) return showHome();
  const v = t.tiers[tier];
  runItems({ id, unit: t.unit, title: t.title, skill: t.skill, tier, intro: v.intro, passage: v.passage, script: v.script, items: v.items });
}
function showEntry() {
  const e = CONTENT.entry, items = [];
  for (const sk of Object.keys(SKILLS)) for (const it of e.sections[sk]) items.push({ ...it, skill: sk });
  app().innerHTML = `<div class="card narrow"><h1>${esc(e.title)}</h1><p>Chào ${esc(S.data.student.ten)}! ${esc(e.intro)}</p><p class="muted">Gồm 4 phần Nghe, Nói, Đọc, Viết, khoảng 30 phút.</p><button class="primary" id="b">Bắt đầu</button></div>`;
  $('#b').onclick = () => runItems({ id: 'DAUVAO', title: e.title, skill: 'dauvao', tier: '', intro: '', items, once: true });
}

// ====== Lam bai ======
function runItems(task) {
  const t0 = Date.now();
  // Bai Nghe, Doc: dao thu tu cau va phuong an moi lan lam.
  let items = task.items.map(it => {
    if (it.t === 'mcq') { const idx = shuffle(it.options.map((_, i) => i)); return { ...it, options: idx.map(i => it.options[i]), a: idx.indexOf(it.a) }; }
    return { ...it };
  });
  if ((task.skill === 'nghe' || task.skill === 'doc') && !task.passage?.includes('(1)')) items = shuffle(items);
  const st = items.map(() => ({ score: null, answer: null }));
  const passage = task.passage ? `<div class="passage">${esc(task.passage).replace(/\n/g, '<br>')}</div>` : '';
  const script = task.script ? `<div class="card"><button class="primary" id="playall">🔊 Nghe đoạn hội thoại</button> <button id="playslow">🐢 Nghe chậm</button></div>` : '';
  let lastSkill = null;
  app().innerHTML = `
    <div class="top"><button class="link" id="back">← Về trang chủ</button><div>${esc(task.title)}${task.tier ? ` · <span class="tier ${task.tier}">${TIERS[task.tier]}</span>` : ''}</div></div>
    ${task.intro ? `<p class="intro">${esc(task.intro)}</p>` : ''}${script}${passage}
    <div id="items">${items.map((it, i) => {
      let head = '';
      if (it.skill && it.skill !== lastSkill) { head = `<h2>Phần ${SKILLS[it.skill]}</h2>`; lastSkill = it.skill; }
      return head + `<div class="item" id="it${i}">${renderItem(it, i)}</div>`;
    }).join('')}</div>
    <div class="card sticky"><button class="primary big" id="submit">Nộp bài</button></div>`;
  $('#back').onclick = async () => { if (await ask('Bài chưa nộp sẽ không được lưu. Về trang chủ?')) showHome(); };
  if (task.script) {
    const key = 'script:' + task.script.join('|'), plain = task.script.map(l => l.replace(/^\w+:\s*/, '')).join(' ... ');
    $('#playall').onclick = () => AUD[key] ? (AUD[plain] = AUD[key], say(plain)) : say(plain);
    $('#playslow').onclick = () => AUD[key] ? (AUD[plain] = AUD[key], say(plain, true)) : say(plain, true);
  }
  items.forEach((it, i) => bindItem(it, i, st[i], task));
  $('#submit').onclick = () => submitTask(task, items, st, t0);
}

function renderItem(it, i) {
  const n = `<span class="n">${i + 1}</span>`;
  const audio = it.audio ? `<button class="say" data-say="${esc(it.audio)}">🔊</button><button class="say" data-slow="${esc(it.audio)}">🐢</button>` : '';
  const pass = it.passage ? `<div class="passage">${esc(it.passage)}</div>` : '';
  switch (it.t) {
    case 'mcq': return `${pass}${n}${audio} ${esc(it.q)}<div class="opts">${it.options.map((o, k) => `<button class="opt" data-k="${k}">${esc(o)}</button>`).join('')}</div><div class="fb"></div>`;
    case 'tf': return `${pass}${n}${audio} ${esc(it.q)}<div class="opts"><button class="opt" data-k="1">Đúng (True)</button><button class="opt" data-k="0">Sai (False)</button></div><div class="fb"></div>`;
    case 'gap': return `${pass}${n}${audio} ${esc(it.q)}<input class="gap" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Viết đáp án"><div class="fb"></div>`;
    case 'order': return `${n} Sắp xếp thành câu đúng:<div class="built"></div><div class="words">${shuffle(it.words.map((w, k) => [w, k])).map(([w, k]) => `<button class="w" data-k="${k}">${esc(w)}</button>`).join('')}</div><button class="link reset">Làm lại câu này</button><div class="fb"></div>`;
    case 'speak': return `${n} <span class="emoji">${it.emoji || '🗣️'}</span> <b class="target">${esc(it.text)}</b> ${it.vi ? `<small class="muted">(${esc(it.vi)})</small>` : ''}
      <div class="row"><button class="say" data-say="${esc(it.text)}">🔊 Nghe mẫu</button><button class="say" data-slow="${esc(it.text)}">🐢</button><button class="rec primary">🎙️ Ghi âm</button></div><div class="fb"></div>`;
    case 'write': return `${n} ${esc(it.prompt)}${it.hints ? `<div class="hints">Gợi ý: ${it.hints.map(h => `<span class="chip">${esc(h)}</span>`).join(' ')}</div>` : ''}
      <textarea rows="7" placeholder="Viết bài của em ở đây..."></textarea><div class="row"><small class="wc muted">0 từ</small><button class="check primary">Kiểm tra lỗi</button></div><div class="fb"></div>`;
  }
}

function bindItem(it, i, s, task) {
  const el = $('#it' + i), fb = $('.fb', el);
  el.querySelectorAll('[data-say]').forEach(b => b.onclick = () => say(b.dataset.say));
  el.querySelectorAll('[data-slow]').forEach(b => b.onclick = () => say(b.dataset.slow, true));
  if (it.t === 'mcq' || it.t === 'tf') {
    el.querySelectorAll('.opt').forEach(b => b.onclick = () => { el.querySelectorAll('.opt').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); s.answer = +b.dataset.k; });
  }
  if (it.t === 'gap') $('input', el).oninput = e => s.answer = e.target.value;
  if (it.t === 'order') {
    const built = $('.built', el); s.answer = [];
    el.querySelectorAll('.w').forEach(b => b.onclick = () => { if (b.disabled) return; b.disabled = true; s.answer.push(it.words[+b.dataset.k]); built.textContent = s.answer.join(' '); });
    $('.reset', el).onclick = () => { s.answer = []; built.textContent = ''; el.querySelectorAll('.w').forEach(b => b.disabled = false); };
  }
  if (it.t === 'speak') {
    s.tries = 0; s.score = null;
    const btn = $('.rec', el);
    btn.onclick = async () => {
      if (btn.dataset.on) { listen.stop && listen.stop(); return; }
      const lim = recLimit(it);
      btn.dataset.on = 1; fb.innerHTML = `<span class="muted">Em đọc đi, đọc xong thì bấm Dừng. Em có ${lim} giây.</span>`;
      try {
        const r = await listen(lim, sec => { btn.textContent = `⏹️ Dừng (${sec}s)`; });
        if (DEMO && !r.alts.length && r.err) throw new Error('Bản xem trước này không dùng được micro (' + r.err + ').');
        const sc = speechScore(it.text, r.alts); s.tries++;
        if (s.score == null || sc.pct > s.score * 100) { s.score = sc.pct / 100; s.answer = { pct: sc.pct, heard: sc.heard, tries: s.tries }; }
        else s.answer.tries = s.tries;
        const [lv, cls] = level(sc.pct);
        const words = norm(it.text).split(' ').map((w, k) => `<span class="${sc.marks[k] ? 'w-ok' : 'w-bad'}">${esc(w)}</span>`).join(' ');
        fb.innerHTML = `<span class="lv ${cls}">${sc.pct}% → ${lv}</span> ${words} ${r.audio ? `<button class="say" data-mine="${r.audio}">▶️ Nghe lại giọng em</button>` : ''}
          <br><small class="muted">${r.alts.length ? 'Máy nghe được: "' + esc(sc.heard || r.alts[0]) + '"' : 'Máy chưa nghe rõ, em đọc to hơn nhé.'} · Lần ${s.tries}, điểm cao nhất ${Math.round(s.score * 100)}%</small>`;
        const mine = $('[data-mine]', fb); if (mine) mine.onclick = () => new Audio(mine.dataset.mine).play();
      } catch (e) { fb.innerHTML = `<span class="bad">${esc(e.message)}</span>`; }
      if (DEMO && s.score == null && !(fb.textContent.includes('%'))) demoSpeak(it, s, fb);
      delete btn.dataset.on; btn.textContent = '🎙️ Ghi âm lại';
    };
  }
  if (it.t === 'write') {
    s.checks = 0; s.first = null; s.errors = null;
    const ta = $('textarea', el), wc = $('.wc', el);
    // Bai kiem tra (dau vao, tong ket Unit): viet mot lan, may cham, khong hien loi de sua.
    const testMode = !!task.once;
    if (testMode) $('.check', el).textContent = 'Lưu bài viết';
    ta.oninput = () => { const n = ta.value.trim().split(/\s+/).filter(Boolean).length; wc.textContent = `${n} từ (cần ${it.minWords} đến ${it.maxWords})`; s.errors = null; };
    $('.check', el).onclick = async () => {
      const text = ta.value.trim(), n = text.split(/\s+/).filter(Boolean).length;
      if (n < it.minWords) return fb.innerHTML = `<span class="bad">Bài cần ít nhất ${it.minWords} từ, em đang có ${n} từ.</span>`;
      if (testMode && !(await ask('Bài viết trong bài kiểm tra chỉ lưu một lần, sau đó không sửa được. Em lưu bài chưa?'))) return;
      fb.innerHTML = '<span class="muted">Máy đang đọc bài của em...</span>';
      try {
        let r = await api('checkWriting', { ...S.user, prompt: it.prompt, text, tier: task.tier, unit: task.unit || 1 });
        // Nhieu ban cung nop: may cham bao ban thi tu doi roi gui lai, em khong can bam lai.
        for (let k = 1; r && r.busy && k <= 6; k++) {
          for (let t = 20; t > 0; t--) { fb.innerHTML = `<span class="muted">Đang chờ chấm vì nhiều bạn cùng nộp... máy tự gửi lại sau ${t} giây (lần ${k}).</span>`; await new Promise(z => setTimeout(z, 1000)); }
          fb.innerHTML = '<span class="muted">Máy đang đọc bài của em...</span>';
          r = await api('checkWriting', { ...S.user, prompt: it.prompt, text, tier: task.tier, unit: task.unit || 1 });
        }
        if (r && r.busy) throw new Error('Máy chấm vẫn đang bận. Em bấm Kiểm tra lại sau vài phút nhé.');
        s.checks++; if (s.first == null) { s.first = text; s.firstReport = r; }
        s.errors = r.errors; s.ai = r; s.text = text;
        if (testMode) { ta.disabled = true; $('.check', el).remove(); fb.innerHTML = '<span class="lv good">Đã lưu bài viết.</span> <small class="muted">Điểm sẽ hiện khi em nộp cả bài.</small>'; return; }
        fb.innerHTML = r.errors.length
          ? `<b>Máy tìm thấy ${r.errors.length} lỗi, em sửa rồi bấm Kiểm tra lại:</b><ul>${r.errors.map(e => `<li><span class="w-bad">${esc(e.doan)}</span>: ${esc(e.goiY)}</li>`).join('')}</ul><small class="muted">Lần kiểm tra ${s.checks}</small>`
          : `<span class="lv good">Không còn lỗi. Em bấm Nộp bài được rồi!</span><br>${esc(r.nhanXet || '')}`;
      } catch (e) { fb.innerHTML = `<span class="bad">Chưa kiểm tra được: ${esc(e.message)}</span>`; }
    };
  }
}

// Chi dung o ban chay thu khi khung xem truoc chan micro: gia lap diem de xem tiep cac buoc.
function demoSpeak(it, s, fb) {
  const b = document.createElement('button'); b.textContent = 'Giả lập điểm (chỉ bản chạy thử)';
  b.onclick = () => { const pct = [40, 65, 85, 100][Math.floor(Math.random() * 4)]; s.tries = (s.tries || 0) + 1; s.score = Math.max(s.score || 0, pct / 100); s.answer = { pct: Math.round(s.score * 100), heard: '', tries: s.tries }; const [lv, c] = level(pct); fb.innerHTML = `<span class="lv ${c}">${pct}% → ${lv}</span> <small class="muted">(điểm giả lập)</small>`; };
  fb.append(document.createElement('br'), b);
}

// Bao cao bai viet theo khung cham cua co: bang loi (cua ban dau), nhan xet 4 tieu chi, diem, ban viet lai sach.
function writingReport(s) {
  const f = s.firstReport || {};
  return { loi: f.loi || [], banVietLai: f.banVietLai || '', canKiemTraDe: f.canKiemTraDe || [], tieuChi: f.tieuChi || {}, doTinCay: f.doTinCay || '' };
}
function reportHtml(r, score) {
  const tc = r.tieuChi || {}, names = { taskResponse: 'Task Response (đúng yêu cầu đề)', coherenceCohesion: 'Coherence & Cohesion (mạch lạc, liên kết)', lexicalResource: 'Lexical Resource (từ vựng)', grammaticalRange: 'Grammatical Range & Accuracy (ngữ pháp)' };
  return `<div class="report">
    <h3>1. Bảng lỗi (bài viết lần đầu)</h3>
    ${r.loi.length ? `<div class="scroll"><table><tr><th>Câu gốc có lỗi</th><th>Loại lỗi</th><th>Câu đã sửa</th><th>Giải thích ngắn gọn</th></tr>${r.loi.map(e => `<tr><td class="bad">${esc(e.cauGoc)}</td><td>${esc(e.loaiLoi)}</td><td class="good">${esc(e.suaGoiY)}</td><td>${esc(e.giaiThich)}</td></tr>`).join('')}</table></div>` : '<p>Bài viết lần đầu không có lỗi. Giỏi lắm!</p>'}
    <h3>2. Nhận xét theo tiêu chí</h3><ul>${Object.entries(names).filter(([k]) => tc[k]).map(([k, n]) => `<li><b>${n}:</b> ${esc(tc[k])}</li>`).join('')}</ul>
    <h3>3. Điểm ước lượng</h3><p><b>${score}/10</b>${r.doTinCay ? ` · độ tin cậy: ${esc(r.doTinCay)}` : ''} · chờ cô duyệt</p>
    ${r.canKiemTraDe.length ? `<p class="muted">${r.canKiemTraDe.map(esc).join('<br>')}</p>` : ''}
    ${r.banVietLai ? `<h3>4. Bản viết lại sạch</h3><div class="passage">${esc(r.banVietLai)}</div>` : ''}
  </div>`;
}

function gradeItem(it, s) {
  switch (it.t) {
    case 'mcq': return s.answer === it.a ? 1 : 0;
    case 'tf': return s.answer === (it.a ? 1 : 0) ? 1 : 0;
    case 'gap': { const a = norm(s.answer || '').replace(/\s*\.\.\.\s*/g, ' '); return it.a.some(x => norm(x).replace(/\s*\.\.\.\s*/g, ' ') === a) ? 1 : 0; }
    case 'order': return norm((s.answer || []).join(' ')) === norm(it.a) ? 1 : 0;
    case 'speak': return s.score || 0;
    // Diem bai viet lay tu lan kiem tra dau tien (dung suc that cua em), cac lan sua sau chi de luyen.
    case 'write': return s.firstReport ? s.firstReport.score / 10 : 0;
  }
}

// Ghi lai em tra loi gi va dap an dung, de co xem chi tiet tung cau o trang giao vien.
const cut = (x, n = 200) => String(x ?? '').slice(0, n);
function ansInfo(it, s) {
  const a = s.answer;
  switch (it.t) {
    case 'mcq': return { a: cut(a != null ? it.options[a] : ''), c: cut(it.options[it.a]) };
    case 'tf': return { a: a == null ? '' : a ? 'Đúng' : 'Sai', c: it.a ? 'Đúng' : 'Sai' };
    case 'gap': return { a: cut(a), c: cut(it.a[0]) };
    case 'order': return { a: cut((a || []).join(' ')), c: cut(it.a) };
    case 'speak': return { a: cut(a && a.heard), c: cut(it.text), tries: s.tries || (a && a.tries) || 1 };
    case 'write': return { a: cut(s.first, 300) };
  }
  return {};
}

async function submitTask(task, items, st, t0) {
  // Kiem tra da lam du chua
  const missing = items.findIndex((it, i) => it.t === 'speak' ? st[i].score == null : it.t === 'write' ? !st[i].ai : st[i].answer == null || (Array.isArray(st[i].answer) && !st[i].answer.length));
  if (missing >= 0) { $('#it' + missing).scrollIntoView({ behavior: 'smooth', block: 'center' }); return alertBox(`Em chưa làm câu ${missing + 1}.`); }
  // Bai viet: phai sua het loi (sau 3 lan kiem tra van con loi thi cho nop, danh dau can co xem)
  let flagged = false;
  for (let i = 0; i < items.length; i++) if (items[i].t === 'write') {
    const s = st[i], cur = $('#it' + i + ' textarea').value.trim();
    if (cur !== s.text) { $('#it' + i).scrollIntoView({ block: 'center' }); return alertBox('Em vừa sửa bài, bấm Kiểm tra lỗi lại trước khi nộp nhé.'); }
    if (s.errors.length && !task.once) {
      if (s.checks < 3) { $('#it' + i).scrollIntoView({ block: 'center' }); return alertBox(`Bài viết còn ${s.errors.length} lỗi. Em sửa xong rồi mới nộp được nhé.`); }
      flagged = true;
    }
  }
  if (task.once && !(await ask('Bài này chỉ nộp được một lần. Em chắc chắn nộp chưa?'))) return;
  const per = items.map((it, i) => gradeItem(it, st[i]));
  const bySkill = {};
  items.forEach((it, i) => { const k = it.skill || task.skill; (bySkill[k] = bySkill[k] || []).push(per[i]); });
  const skillScores = Object.fromEntries(Object.entries(bySkill).map(([k, v]) => [k, Math.round(100 * v.reduce((a, b) => a + b, 0) / v.length) / 10]));
  const score = Math.round(100 * per.reduce((a, b) => a + b, 0) / per.length) / 10;
  const w = items.findIndex(it => it.t === 'write');
  const payload = {
    ...S.user, taskId: task.id, skill: task.skill, tier: task.tier, score, skillScores,
    durationSec: Math.round((Date.now() - t0) / 1000), deviceId,
    details: items.map((it, i) => ({ t: it.t, sk: it.skill || task.skill, q: cut(it.text || it.q || it.a || ''), ok: Math.round(per[i] * 100), ...ansInfo(it, st[i]) })),
    speak: items.map((it, i) => it.t === 'speak' ? { word: it.text, pct: st[i].answer.pct, tries: st[i].tries } : null).filter(Boolean),
    writing: w >= 0 ? { v1: st[w].first, v2: st[w].text, aiScore: st[w].firstReport.score, aiComment: st[w].firstReport.nhanXet, errorsLeft: st[w].errors.length, checks: st[w].checks, flagged, report: writingReport(st[w]) } : null
  };
  $('#submit').disabled = true; $('#submit').textContent = 'Đang nộp...';
  try {
    const r = await api('submit', payload);
    await refresh();
    showResult(task, items, st, per, score, skillScores, r, payload);
  } catch (e) { alertBox('Nộp chưa được: ' + e.message); $('#submit').disabled = false; $('#submit').textContent = 'Nộp bài'; }
}

function showResult(task, items, st, per, score, skillScores, r, payload) {
  const rows = items.map((it, i) => {
    const ok = per[i] >= 0.8 ? 'good' : per[i] >= 0.5 ? 'ok' : 'bad';
    let ans = '';
    if (it.t === 'mcq') ans = `Đáp án: ${esc(it.options[it.a])}`;
    if (it.t === 'tf') ans = `Đáp án: ${it.a ? 'Đúng' : 'Sai'}`;
    if (it.t === 'gap') ans = `Đáp án: ${esc(it.a[0])}`;
    if (it.t === 'order') ans = `Câu đúng: ${esc(it.a)}`;
    if (it.t === 'speak') ans = `${esc(it.text)}: ${st[i].answer.pct}% → ${level(st[i].answer.pct)[0]}`;
    if (it.t === 'write') ans = `Điểm máy đề xuất ${st[i].firstReport.score}/10 (tính theo bài viết lần đầu), chờ cô duyệt. ${esc(st[i].firstReport.nhanXet || '')}${reportHtml(writingReport(st[i]), st[i].firstReport.score)}`;
    return `<li class="${ok}">${ans}${it.explain && per[i] < 1 ? `<br><small>${esc(it.explain)}</small>` : ''}</li>`;
  }).join('');
  const skills = task.skill === 'tongket' || task.skill === 'dauvao'
    ? `<div class="tiers">${Object.entries(skillScores).map(([k, v]) => `<span class="tier">${SKILLS[k]}: ${v}/10</span>`).join('')}</div>` : '';
  app().innerHTML = `<div class="card narrow center">
    <h1>${score}/10</h1><p>${score >= 8 ? 'Tuyệt vời!' : score >= 5 ? 'Khá lắm, luyện thêm để giỏi hơn nhé!' : 'Em làm lại để tiến bộ nhé, được làm bao nhiêu lần cũng được.'}</p>${skills}
    ${r && r.newTiers ? `<p>Tầng của em: ${Object.entries(r.newTiers).map(([k, v]) => `<span class="tier ${v}">${SKILLS[k]}: ${TIERS[v]}</span>`).join(' ')}</p>` : ''}
    ${task.skill === 'tongket' ? '<p class="muted">Tầng mới của em đã được cập nhật cho Unit sau.</p>' : ''}
  </div><div class="card"><h2>Xem lại bài</h2><ol class="review">${rows}</ol></div>
  <div class="card center">${!task.once ? '<button id="again">Làm lại</button> ' : ''}<button id="phieu">🖨️ In / Lưu PDF</button> <button class="primary" id="home">Về trang chủ</button></div>`;
  if ($('#again')) $('#again').onclick = () => task.id === 'TL' ? runItems(task) : startTask(task.id);
  const st0 = S.data.student, rec = { ...payload, ten: st0.ten, lop: st0.lop, stt: st0.stt, time: Date.now(), tiers: r && r.newTiers, lan: task.once ? 0 : S.data.results?.[task.id]?.attempts };
  $('#phieu').onclick = () => Phieu.open([{ recs: [rec], file: Phieu.fileName(rec) }]);
  $('#home').onclick = () => route();
}

// ====== Khoi dong ======
(async () => {
  if (sessionStorage.user) { try { S.user = JSON.parse(sessionStorage.user); await refresh(); return route(); } catch (e) { } }
  showLogin();
})();
