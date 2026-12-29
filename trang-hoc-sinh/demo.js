// May chu gia lap cho ban chay thu: du lieu luu trong trinh duyet (localStorage).
// Khi da co link Apps Script, file nay khong duoc dung.
const DemoServer = (() => {
  const NAMES = ['Nguyễn Văn An', 'Trần Thị Bình', 'Lê Minh Châu', 'Phạm Gia Duy', 'Hoàng Thu Hà', 'Võ Quốc Huy', 'Đặng Ngọc Lan', 'Bùi Thanh Long', 'Đỗ Mai Phương', 'Huỳnh Tấn Phát'];
  const db = () => JSON.parse(localStorage.demoDB || '{"results":[],"tiers":{},"approve":{},"assign":[]}');
  const save = d => localStorage.demoDB = JSON.stringify(d);
  const code = (lop, stt) => lop.replace('/', '') + String(stt).padStart(2, '0');
  const key = (lop, stt) => lop + '#' + stt;
  const cfg = { vuon: 8, nen: 5, pw: '1234' };
  const tierOf = s => s >= cfg.vuon ? 'vuon' : s >= cfg.nen ? 'vung' : 'nen';
  const logT = (D, lop, stt, o, n, bai, sc, nguon) => { D.log = D.log || []; Object.keys(n).filter(k => !o || o[k] !== n[k]).forEach(k => D.log.push({ time: new Date().toISOString(), lop, stt, ten: NAMES[stt - 1], bai, k, diem: sc && sc[k] != null ? sc[k] : '', cu: o ? o[k] : '', moi: n[k], nguon })); };
  const wait = v => new Promise(r => setTimeout(() => r(v), 250));
  // Ban thu: ma 4 so -> lop + so thu tu (6105 = lop 6/1, so 5).
  function auth(d) { const m = String(d.ma || '').trim(), lop = m[0] + '/' + m[1], stt = +m.slice(2); if (!/^6[1-47]\d\d$/.test(m) || stt < 1 || stt > NAMES.length) throw new Error('Mã chưa đúng. Mã gồm 2 số của lớp và 2 số thứ tự, ví dụ 6105.'); d.lop = lop; d.stt = stt; }
  function summary(d, lop, stt) {
    const D = db(), out = {};
    D.results.filter(r => r.lop === lop && r.stt == stt).forEach(r => {
      const o = out[r.taskId] = out[r.taskId] || { attempts: 0, best: 0, first: r.score };
      o.attempts++; o.best = Math.max(o.best, r.score);
      const ap = D.approve[r.id]; if (ap) { o.approved = ap.diem; o.nhanxet = ap.nhanxet; }
    });
    return out;
  }
  function weak(lop, stt) {
    const m = {};
    db().results.filter(r => r.lop === lop && r.stt == stt && r.speak).forEach(r => r.speak.forEach(s => { m[s.word] = Math.max(m[s.word] ?? 0, s.pct); }));
    return Object.keys(m).filter(w => m[w] < 50);
  }
  return {
    login: d => { auth(d); const D = db(); return wait({ student: { lop: d.lop, stt: d.stt, ten: NAMES[d.stt - 1], tiers: D.tiers[key(d.lop, d.stt)] || null }, results: summary(D, d.lop, d.stt), assignments: D.assign, weakWords: weak(d.lop, d.stt) }); },
    submit: d => {
      auth(d); const D = db();
      if ((d.taskId === 'DAUVAO' || d.taskId.endsWith('-TK')) && D.results.some(r => r.lop === d.lop && r.stt == d.stt && r.taskId === d.taskId)) throw new Error('Bài này chỉ làm một lần.');
      const id = Date.now() + '' + Math.floor(Math.random() * 1000);
      D.results.push({ id, time: new Date().toISOString(), ...d, ma: undefined });
      let newTiers = null;
      const old = D.tiers[key(d.lop, d.stt)] || null;
      if (d.taskId === 'DAUVAO') { newTiers = Object.fromEntries(Object.entries(d.skillScores).map(([k, v]) => [k, tierOf(v)])); D.tiers[key(d.lop, d.stt)] = newTiers; logT(D, d.lop, d.stt, old, newTiers, 'DAUVAO', d.skillScores, 'Đầu vào'); }
      else if (d.taskId.endsWith('-TK') && old) { const O = ['nen', 'vung', 'vuon']; newTiers = { ...old }; Object.entries(d.skillScores || {}).forEach(([k, v]) => { const i = O.indexOf(old[k]); if (i >= 0) newTiers[k] = v >= cfg.vuon ? O[Math.min(2, i + 1)] : v < cfg.nen ? O[Math.max(0, i - 1)] : old[k]; }); D.tiers[key(d.lop, d.stt)] = newTiers; logT(D, d.lop, d.stt, old, newTiers, d.taskId, d.skillScores, 'Tự động'); }
      save(D); return wait({ ok: true, id, newTiers });
    },
    myResults: d => {
      auth(d); const D = db(), mine = x => x.lop === d.lop && x.stt == d.stt;
      return wait({ tiers: D.tiers[key(d.lop, d.stt)] || null, tierLog: (D.log || []).filter(mine), results: D.results.filter(r => mine(r) && r.taskId === d.taskId).map(r => ({ ...r, deviceId: undefined, approved: D.approve[r.id] || null })) });
    },
    checkWriting: ({ text }) => {
      // Ban thu: kiem tra theo quy tac don gian. Ban that dung AI (Gemini) theo khung cham cua co.
      const loi = [];
      const add = (cauGoc, loaiLoi, suaGoiY, giaiThich) => loi.push({ cauGoc, loaiLoi, suaGoiY, giaiThich });
      text.split(/(?<=[.!?])\s+/).forEach(s => { if (/^[a-z]/.test(s)) add(s.split(' ').slice(0, 3).join(' '), 'Dấu câu - Viết hoa đầu câu', s[0].toUpperCase() + s.split(' ').slice(0, 3).join(' ').slice(1), 'Chữ đầu câu phải viết hoa.'); });
      if (!/[.!?]$/.test(text.trim())) add(text.trim().split(' ').slice(-3).join(' '), 'Dấu câu - Thiếu dấu chấm', text.trim().split(' ').slice(-3).join(' ') + '.', 'Cuối câu cần dấu chấm.');
      if (/\si\s/.test(text)) add(' i ', 'Đại từ - Viết hoa I', ' I ', 'Chữ I (tôi) luôn viết hoa.');
      const m = text.match(/\b(he|she|it|my \w+)\s+(go|like|have|do|play|watch|study)\b/i);
      if (m) add(m[0], 'Động từ - Hòa hợp S-V', m[1] + ' ' + ({ go: 'goes', have: 'has', do: 'does', study: 'studies', watch: 'watches' }[m[2].toLowerCase()] || m[2] + 's'), 'Chủ ngữ số ít ở hiện tại đơn thì động từ thêm -s/-es.');
      // Mot so loi hay gap o lop 6 (ban thu)
      (text.match(/\b(a|an|one) (?!bus\b|class\b|glass\b|dress\b|boss\b)([a-z]+[^s]s)\b/gi) || []).forEach(x => { const [a, w] = x.split(' '); add(x, 'Danh từ - Số ít/số nhiều', a + ' ' + w.replace(/(ch|sh|x|s)es$/, '$1').replace(/ies$/, 'y').replace(/s$/, ''), 'Sau a/an là danh từ số ít, không thêm -s.'); });
      (text.match(/\b(a|an) (countryside|city centre|sea|sun|moon|sky)\b/gi) || []).forEach(x => add(x, 'Mạo từ', 'the ' + x.split(' ').slice(1).join(' '), 'Danh từ chỉ thứ duy nhất (countryside, sea, sun...) dùng "the".'));
      (text.match(/\b(I|you|we|they) (is|are|am)\b/gi) || []).filter(x => !/^i am$|^(you|we|they) are$/i.test(x)).forEach(x => { const p = x.split(' ')[0]; add(x, 'Động từ - Hòa hợp S-V', p + ' ' + (/^i$/i.test(p) ? 'am' : 'are'), 'I đi với am; you/we/they đi với are.'); });
      (text.match(/\b(he|she|it) (are|am)\b/gi) || []).forEach(x => add(x, 'Động từ - Hòa hợp S-V', x.split(' ')[0] + ' is', 'He/she/it đi với is.'));
      (text.match(/\b(I|you|we|they) (goes|likes|has|does|plays|watches|studies|lives)\b/gi) || []).forEach(x => { const [p, v] = x.split(' '); add(x, 'Động từ - Hòa hợp S-V', p + ' ' + ({ goes: 'go', has: 'have', does: 'do', watches: 'watch', studies: 'study' }[v.toLowerCase()] || v.slice(0, -1)), 'Chủ ngữ I/you/we/they: động từ giữ nguyên, không thêm -s.'); });
      (text.match(/\b(\d+|eleven|twelve|ten) year (old)\b/gi) || []).forEach(x => add(x, 'Danh từ - Số ít/số nhiều', x.replace(/year/i, 'years'), 'Từ 2 tuổi trở lên viết "years old".'));
      const n = text.split(/\s+/).length, score = Math.max(3, Math.min(10, 10 - loi.length * 1.5 - (n < 30 ? 1 : 0)));
      let fixed = text; loi.forEach(e => { if (e.cauGoc.trim()) fixed = fixed.replace(e.cauGoc, e.suaGoiY); });
      return wait({
        errors: loi.map(e => ({ doan: e.cauGoc, goiY: e.loaiLoi + ': ' + e.giaiThich })), loi, score: Math.round(score * 2) / 2, doTinCay: 'thấp (bản chạy thử)',
        tieuChi: { taskResponse: 'Bài viết đúng chủ đề trường học.', coherenceCohesion: 'Các câu nối tiếp rõ ràng; có thể dùng thêm and, but, because.', lexicalResource: 'Dùng được từ vựng của Unit 1.', grammaticalRange: loi.length ? 'Còn lỗi cần sửa ở bảng trên.' : 'Câu đúng ngữ pháp.' },
        banVietLai: fixed, canKiemTraDe: [], nhanXet: loi.length ? 'Em sửa các lỗi trên nhé.' : 'Bài viết rõ ràng, đúng chủ đề.'
      });
    },
    // ---- giao vien ----
    tLogin: ({ pw }) => { if (pw !== cfg.pw) throw new Error('Sai mật khẩu (bản thử: 1234).'); return wait({ ok: true }); },
    tOverview: ({ pw, lop }) => {
      if (pw !== cfg.pw) throw new Error('Sai mật khẩu');
      const D = db();
      const students = NAMES.map((ten, i) => ({ stt: i + 1, ten, tiers: D.tiers[key(lop, i + 1)] || null }));
      const results = D.results.filter(r => r.lop === lop).map(r => ({ ...r, approved: D.approve[r.id] || null }));
      return wait({ students, results, assignments: D.assign, tierLog: (D.log || []).filter(x => x.lop === lop) });
    },
    tApprove: ({ pw, items }) => { if (pw !== cfg.pw) throw new Error('Sai mật khẩu'); const D = db(); items.forEach(x => D.approve[x.id] = { diem: x.diem, nhanxet: x.nhanxet }); save(D); return wait({ ok: true }); },
    tSetTiers: ({ pw, lop, changes }) => { if (pw !== cfg.pw) throw new Error('Sai mật khẩu'); const D = db(); changes.forEach(c => { logT(D, lop, c.stt, D.tiers[key(lop, c.stt)] || null, c.tiers, '', null, 'Cô chỉnh'); D.tiers[key(lop, c.stt)] = c.tiers; }); save(D); return wait({ ok: true }); },
    tAssign: ({ pw, list }) => { if (pw !== cfg.pw) throw new Error('Sai mật khẩu'); const D = db(); D.assign = list; save(D); return wait({ ok: true }); }
  };
})();
