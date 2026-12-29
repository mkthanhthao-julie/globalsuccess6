// Phieu ket qua in A4 / luu PDF, dung chung cho trang hoc sinh (app.js) va trang giao vien (teacher.js).
// rec = { ten, lop, stt, taskId, time, tier, score, skillScores, tiers, durationSec, details, writing, approved, lan }
const Phieu = (() => {
  const TIER_KEY = { 'Nền': 'nen', 'Vững': 'vung', 'Vươn': 'vuon' }; // Sheet luu ten tang co dau
  const soft = x => x.t === 'speak' || x.t === 'write'; // cham theo %, khong phai dung/sai
  const lv = p => p >= 80 ? 'Tốt' : p >= 50 ? 'Đạt' : 'Cần luyện thêm';
  const isBad = x => x.ok < (soft(x) ? 50 : 100);

  function findTask(id) {
    if (id === 'DAUVAO') return { name: CONTENT.entry.title, parts: Object.values(CONTENT.entry.sections) };
    for (const [u, U] of Object.entries(CONTENT.units)) {
      const t = U.tasks[id];
      if (t) return { name: `Unit ${u}: ${U.title} · ${t.title.replace(/\s*\(làm 1 lần\)/, '')}`, parts: [...Object.values(t.tiers || {}), ...Object.values(t.sections || {}).flatMap(x => Object.values(x))].map(b => Array.isArray(b) ? b : b.items || []) };
    }
    return { name: id === 'TL' ? 'Tự luyện từ vựng' : id, parts: [] };
  }
  // Loi giai thich khong luu trong Sheet: tim lai trong noi dung bai theo cau hoi va dap an.
  function explainOf(items, x) {
    if (x.c == null || soft(x)) return '';
    const it = items.find(i => i.t === x.t && String(i.q || i.a || '').slice(0, 200) === x.q &&
      (i.t === 'mcq' ? String(i.options[i.a]).slice(0, 200) === x.c : i.t === 'tf' ? (i.a ? 'Đúng' : 'Sai') === x.c : true));
    return it && it.explain || '';
  }

  function writingHtml(w, ap) {
    const r = w.report || {}, tc = r.tieuChi || {};
    const names = { taskResponse: 'Đúng yêu cầu đề', coherenceCohesion: 'Mạch lạc, liên kết', lexicalResource: 'Từ vựng', grammaticalRange: 'Ngữ pháp' };
    const tcs = Object.entries(names).filter(([k]) => tc[k]);
    return `<section class="ws-block"><h3 class="ws-ex"><span>Bài viết</span> <em>Máy chấm ${esc(w.aiScore)}/10 · ${ap ? `cô duyệt ${esc(ap.diem)}/10` : 'chờ cô duyệt'}</em></h3>
      <p class="pk-lb">Bài viết của em (lần đầu)</p><div class="ws-passage pk-text">${esc(w.v1)}</div>
      ${(r.loi || []).length ? `<p class="pk-lb">Các lỗi cần sửa</p><table class="pk-tb"><thead><tr><th>Câu gốc</th><th>Loại lỗi</th><th>Câu đã sửa</th><th>Giải thích</th></tr></thead><tbody>${r.loi.map(e => `<tr><td>${esc(e.cauGoc)}</td><td>${esc(e.loaiLoi)}</td><td>${esc(e.suaGoiY)}</td><td>${esc(e.giaiThich)}</td></tr>`).join('')}</tbody></table>` : ''}
      ${tcs.length ? `<p class="pk-lb">Nhận xét</p><ul class="pk-ul">${tcs.map(([k, n]) => `<li><b>${n}:</b> ${esc(tc[k])}</li>`).join('')}</ul>` : w.aiComment ? `<p>${esc(w.aiComment)}</p>` : ''}
      ${r.banVietLai ? `<p class="pk-lb">Bản viết đã sửa lỗi</p><div class="ws-passage pk-text">${esc(r.banVietLai)}</div>` : ''}</section>`;
  }

  function sheet(rec) {
    const T = findTask(rec.taskId), items = T.parts.flat(), d = rec.details || [], ap = rec.approved;
    const time = new Date(rec.time).toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' });
    const tier = TIER_KEY[rec.tier] || rec.tier;
    const sks = Object.keys(SKILLS).filter(k => (rec.skillScores || {})[k] != null);
    const many = sks.length > 1;
    // Bang tong hop chi co o bai tong ket va dau vao (nhieu ky nang).
    const sum = many ? `<table class="pk-tb pk-sum"><thead><tr><th></th>${sks.map(k => `<th>${SKILLS[k]}</th>`).join('')}</tr></thead><tbody>
      <tr><th>Điểm</th>${sks.map(k => `<td><b>${esc(rec.skillScores[k])}</b>/10</td>`).join('')}</tr>
      ${rec.tiers ? `<tr><th>Tầng sau bài này</th>${sks.map(k => `<td><b>${TIERS[rec.tiers[k]] || ''}</b></td>`).join('')}</tr>` : ''}</tbody></table>` : '';
    let last = null;
    const rows = d.map((x, i) => {
      const head = many && x.sk !== last ? `<tr class="pk-sk"><th colspan="5">Phần ${esc(SKILLS[x.sk] || '')}</th></tr>` : ''; last = x.sk;
      const ex = isBad(x) ? explainOf(items, x) : '';
      const ans = x.t === 'write' ? '<i>Xem phần Bài viết bên dưới</i>' : x.t === 'speak' ? (x.a ? `Máy nghe: ${esc(x.a)}` : '') : x.a == null ? '' : x.a === '' ? '<i>(bỏ trống)</i>' : esc(x.a);
      return `${head}<tr class="${isBad(x) ? 'pk-sai' : ''}"><td>${i + 1}</td><td>${x.t === 'order' ? 'Sắp xếp thành câu đúng' : x.t === 'write' ? 'Viết đoạn văn' : esc(x.q)}</td><td>${ans}</td><td>${soft(x) ? '' : esc(x.c ?? '')}${ex ? `<br><small>${esc(ex)}</small>` : ''}</td><td class="pk-kq">${soft(x) ? `${x.ok}% → ${lv(x.ok)}` : x.ok >= 100 ? '✓ Đúng' : '✗ Sai'}</td></tr>`;
    }).join('');
    const wrong = d.filter(isBad).length;
    return `<article class="ws-sheet pk">
      <header class="ws-top"><div>THCS Nguyễn Công Trứ · Tiếng Anh 6 Global Success</div><div>${TIERS[tier] ? `<span class="tier">Tầng ${TIERS[tier]}</span>` : ''}</div></header>
      <div class="ws-head"><div><h1 class="ws-title">PHIẾU KẾT QUẢ</h1><p class="ws-sub">${esc(T.name)}</p></div><div class="ws-score">ĐIỂM<b class="pk-diem">${esc(rec.score)}<small>/10</small></b></div></div>
      <div class="pk-info"><span>Họ và tên: <b>${esc(rec.ten)}</b></span><span>Lớp: <b>${esc(rec.lop)}</b></span><span>STT: <b>${esc(rec.stt)}</b></span>
        <span>Nộp lúc: <b>${time}</b></span>${rec.lan ? `<span>Lần làm: <b>${rec.lan}</b></span>` : ''}<span>Thời gian làm: <b>${Math.max(1, Math.round((rec.durationSec || 0) / 60))} phút</b></span></div>
      ${sum}
      ${d.length ? `<section class="ws-block"><h3 class="ws-ex"><span>Xem lại bài</span> <em>${d.length} câu, ${wrong} câu sai hoặc cần luyện</em></h3>
        <table class="pk-tb"><thead><tr><th>#</th><th>Câu hỏi / từ</th><th>Em trả lời</th><th>Đáp án đúng</th><th>Kết quả</th></tr></thead><tbody>${rows}</tbody></table></section>` : '<p class="ws-intro">Lần nộp này không có chi tiết từng câu.</p>'}
      ${rec.writing ? writingHtml(rec.writing, ap) : ''}
      <div class="pk-nx"><b>Nhận xét của cô:</b> ${ap && ap.nhanxet ? esc(ap.nhanxet) : '<div class="ws-lines"><div></div><div></div></div>'}</div>
      <footer class="ws-foot"><span>Chữ ký giáo viên: ..............................</span><span>Chữ ký phụ huynh: ..............................</span></footer></article>`;
  }

  // choices: [{ label, recs, file }]. Nhieu lua chon thi hien o chon (lan nop, hoac ca lop).
  function open(choices, k = 0) {
    const m = document.createElement('div'); m.className = 'modal ws-modal';
    m.innerHTML = `<div class="card pv"><div class="pv-head no-print"><b>Phiếu kết quả</b>
      ${choices.length > 1 ? `<label class="ws-ctl">Lần nộp <select class="pkSel">${choices.map((c, i) => `<option value="${i}" ${i === k ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}</select></label>` : ''}
      <span><button class="primary pkPrint">🖨️ In / Lưu PDF</button><button class="pkClose">Đóng</button></span></div>
      <p class="muted no-print">Muốn có file PDF: bấm nút trên, ở ô Máy in chọn "Lưu dưới dạng PDF".</p><div class="pkBody"></div></div>`;
    document.body.append(m);
    const sel = m.querySelector('.pkSel'), cur = () => choices[sel ? +sel.value : 0];
    const draw = () => { m.querySelector('.pkBody').innerHTML = cur().recs.map(sheet).join(''); };
    draw(); if (sel) sel.onchange = draw;
    m.querySelector('.pkPrint').onclick = () => {
      // Ten trang la ten file PDF goi y khi luu.
      const old = document.title;
      window.onafterprint = () => { document.body.classList.remove('ws-printing'); document.title = old; window.onafterprint = null; };
      document.title = cur().file.replace(/[\\/:*?"<>|]+/g, '-'); document.body.classList.add('ws-printing');
      window.print();
    };
    m.querySelector('.pkClose').onclick = () => m.remove();
    m.onclick = e => { if (e.target === m) m.remove(); };
  }
  const fileName = r => `Phieu ket qua ${r.lop} - ${String(r.stt).padStart(2, '0')} ${r.ten} - ${r.taskId}`;
  // Tang cua em ngay sau lan nop nay: uu tien dong lich su do chinh bai nay tao ra, roi den lan doi gan nhat truoc do.
  function tiersAfter(s, r, tierLog) {
    if (!s.tiers || !(r.taskId === 'DAUVAO' || /-TK$/.test(r.taskId))) return null;
    const log = (tierLog || []).filter(x => x.stt == s.stt).sort((a, b) => a.time < b.time ? -1 : 1);
    return Object.fromEntries(Object.keys(SKILLS).map(k => {
      const l = log.filter(x => x.k === k), own = l.find(x => x.bai === r.taskId), before = l.filter(x => x.time <= r.time).pop(), after = l.find(x => x.time > r.time);
      return [k, own ? own.moi : before ? before.moi : after && after.cu ? after.cu : s.tiers[k]];
    }));
  }
  const toRec = (s, lop, rs, i, log) => ({ ...rs[i], ten: s.ten, lop, stt: s.stt, tiers: tiersAfter(s, rs[i], log), lan: rs.length > 1 ? `${i + 1}/${rs.length}` : 0 });
  // Mo phieu cua mot em voi moi lan nop (rs xep tu cu den moi), mac dinh lan gan nhat.
  function openAll(s, lop, rs, log) {
    open(rs.map((r, i) => { const rec = toRec(s, lop, rs, i, log); return { label: `Lần ${i + 1}: ${r.score}/10 · ${new Date(r.time).toLocaleString('vi-VN')}`, recs: [rec], file: fileName(rec) }; }), rs.length - 1);
  }
  return { open, openAll, toRec, fileName };
})();
