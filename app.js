/* 클리포 가이드 뼈대 — 데이터(data/*.js)를 읽어 각 페이지를 그린다. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var TRI = '<svg class="tri" viewBox="0 0 10 12" fill="currentColor" aria-hidden="true"><path d="M0 0l10 6-10 6z"/></svg>';
  var PLAY = '<svg width="26" height="26" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M7 4l12 8-12 8z"/></svg>';

  var fmtShort = function (iso) { var d = new Date(iso); return (d.getMonth() + 1) + '.' + d.getDate(); };
  var fmtDate = function (iso) { var d = new Date(iso); return d.getFullYear() + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + String(d.getDate()).padStart(2, '0'); };
  var byId = function (id) { for (var i = 0; i < VIDEOS.length; i++) if (VIDEOS[i].id === id) return VIDEOS[i]; return null; };
  var qs = function (k) { return new URLSearchParams(location.search).get(k); };
  // 글·영상마다 고유 주소(build.py가 post-<id>.html · video-<id>.html 을 만든다 — 공유 미리보기에 제목·그림이 따로 잡히게)
  var postUrl = function (id) { return 'post-' + id + '.html'; };
  var videoUrl = function (id, q) { return 'video-' + id + '.html' + (q ? '?' + q : ''); };
  // 12-10 SEO(루카스): 영상 쪽 본문 = 요약 + 영상 순서대로 따라 하기(videos.js howto). build.py가 같은 HTML을 미리 넣는다(howto_html) — 고치면 둘 다
  // 12-11 루카스 검색 랜딩: 세특 영상(E0 · E2) 영상 아래 버튼 — build.py V_CTA와 같게
  var V_CTA = '<div class="v-cta"><a class="btn-o sm" href="seteuk-ai.html">글로 자세히 보기 → 세특 AI 작성법</a>'
    + '<a class="btn sm" href="https://clipo.ai/?utm_source=guide&amp;utm_medium=video_cta&amp;utm_campaign=guide" target="_blank" rel="noopener">클리포 무료로 시작하기 ↗</a></div>';
  var howtoHtml = function (v) {
    if (!v.howto) return '';
    return '<h2 class="v-h">단계별로 보기</h2>' + (v.howtoIntro ? '<p>' + esc(v.howtoIntro) + '</p>' : '')
      + '<ol class="v-steps">' + v.howto.map(function (s) { return '<li><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></li>'; }).join('') + '</ol>'
      + (v.howtoNote ? '<p>' + esc(v.howtoNote) + '</p>' : '')
      + (v.cat === 'record' ? '<p class="v-more">세특 · 창체 · 행특 초안을 만드는 흐름은 <a href="seteuk-ai.html">세특 AI 작성법</a>에 한 번에 정리해 두었어요.</p>' : ''); // 생기부 묶음에만
  };
  var pageId = function (k) { return qs(k) || document.body.getAttribute('data-id'); };
  // 시작하기 재생목록(videos.js START) — 기능 탭 영상을 골라 이은 순서표
  var startList = function () { return (window.START || []).map(byId).filter(Boolean); };
  if (/[?&]draft/.test(location.search)) document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]'); if (!a) return; var h = a.getAttribute('href');
    if (/^(post|news|learn|video|training|index)[\w-]*\.html/.test(h) && h.indexOf('draft') < 0) a.setAttribute('href', h + (h.indexOf('?') > -1 ? '&' : '?') + 'draft=1');
  }, true);

  /* ---------- 공용 렌더 ---------- */
  function vcard(v, q) {
    var foot = v.since ? '<span class="badge upd">' + fmtShort(v.since) + ' 업데이트</span>' : (v.isNew ? '<span class="badge new">신규</span>' : '<span></span>');
    foot += v.dur ? '<span class="badge dur">' + TRI + ' ' + esc(v.dur) + '</span>' : '<span class="badge soon">준비 중</span>';
    return '<a class="vcard' + (v.dur ? '' : ' soon') + '" href="' + videoUrl(v.id, typeof q === 'string' ? q : '') + '" data-cat="' + v.cat + '" data-title="' + esc(v.title) + '">'
      + '<div class="art">' + ((v.art && ART[v.art]) || ART['cat_' + v.cat]) + '</div>'
      + '<div class="cat">' + esc(CATS[v.cat].name) + '</div><div class="t">' + esc(v.title) + '</div>'
      + '<div class="foot">' + foot + '</div></a>';
  }
  function pcard(p) {
    return '<a class="pcard" href="' + (p.link || postUrl(p.id)) + '" data-tag="' + esc(p.tag || '') + '">'
      + '<div class="thumb">' + (p.thumb ? '<img src="' + p.thumb + '" alt="" loading="lazy">' : '') + '</div><div class="in">'
      + '<div class="meta"><span class="kind ' + p.type + '" data-tag="' + esc(p.tag || '') + '">' + kindOf(p) + '</span>' + fmtDate(p.date) + '</div>'
      + '<div class="t">' + esc(p.title) + '</div><div class="d">' + esc(p.summary) + '</div></div></a>';
  }
  // 연수 카드 메타 한 줄: 아이콘 + 글. 아이콘은 그릴 때 바로 넣는다(탭을 바꿔 다시 그려도 빠지지 않게)
  function metaRow(ic, text) { return '<div><span class="ico">' + ((window.ICONS && ICONS[ic]) || '') + '</span><span>' + text + '</span></div>'; }
  function tcard(t) {
    var past = new Date(t.date) < new Date();
    var d = new Date(t.date);
    var days = ['일', '월', '화', '수', '목', '금', '토'];
    var when = (d.getMonth() + 1) + '월 ' + d.getDate() + '일(' + days[d.getDay()] + ') ' + (d.getHours() >= 12 ? '오후 ' + (d.getHours() - 12 || 12) : '오전 ' + d.getHours()) + ':' + String(d.getMinutes()).padStart(2, '0') + (t.dur ? ' · ' + t.dur : '');
    var acts = past
      ? (t.replay ? '<a class="btn-o sm" href="' + t.replay + '" target="_blank" rel="noopener">다시 보기 ↗</a>' : '<span class="badge soon">다시 보기 준비 중</span>')
      : '<a class="btn" href="' + t.form + '" target="_blank" rel="noopener">신청 ↗</a><span class="tc-hint">구글 설문 · 30초</span>';
    return '<div class="tcard' + (past ? ' closed' : '') + '"><div class="day"><b>' + d.getDate() + '</b><span>' + (d.getMonth() + 1) + '월 ' + days[d.getDay()] + '</span></div><div>'
      + '<span class="tc-badge' + (past ? ' closed' : '') + '">' + (past ? '지난 연수' : '모집 중') + '</span>'
      + '<div class="tc-title">' + esc(t.title) + '</div>'
      + '<div class="tc-meta">' + metaRow('calendar', when) + metaRow(/온라인|zoom|줌/i.test(t.place || '') ? 'online' : 'school', esc(t.place)) + metaRow('person', esc(t.speaker)) + '</div>'
      + (t.topic && !/곧 공개/.test(t.topic) ? '<div class="tc-topic">' + esc(t.topic) + '</div>' : '')  // '곧 공개' 같은 자리표시 문구는 빼고(홈 hrow와 같게)
      + '<div class="tc-actions">' + acts + '</div></div></div>';
  }
  // 홈 연수 한 줄(10-15 올립: 큰 카드 1장 → 모집 중인 연수를 한 상자 안에 줄로 모두). 날짜 · 제목 · 시간과 강사 · 신청
  function hrow(t) {
    var d = new Date(t.date), days = ['일', '월', '화', '수', '목', '금', '토'];
    var time = (d.getHours() >= 12 ? '오후 ' + (d.getHours() - 12 || 12) : '오전 ' + d.getHours()) + ':' + String(d.getMinutes()).padStart(2, '0');
    return '<div class="trow"><div class="day"><b>' + d.getDate() + '</b><span>' + (d.getMonth() + 1) + '월 ' + days[d.getDay()] + '</span></div>'
      + '<div class="trow-in"><div class="trow-t">' + esc(t.title) + '</div>' + (t.topic && !/곧 공개/.test(t.topic) ? '<div class="trow-p">' + esc(t.topic) + '</div>' : '') + '<div class="trow-m">' + time + (t.dur ? ' · ' + esc(t.dur) : '') + ' · ' + esc(t.speaker) + '</div></div>'
      + '<a class="btn sm" href="' + t.form + '" target="_blank" rel="noopener">신청 ↗</a></div>';
  }
  // 홈 연수 상자의 지난 연수 한 줄(10-15 올립: 모집 중이 2개 미만이면 빈 자리를 지난 연수로 채워 소식 상자와 높이를 맞춘다). 날짜(회색) · 제목 · 과목과 강사 · 자료
  function prow(t) {
    var d = new Date(t.date), days = ['일', '월', '화', '수', '목', '금', '토'];
    return '<div class="trow past"><div class="day"><b>' + d.getDate() + '</b><span>' + (d.getMonth() + 1) + '월 ' + days[d.getDay()] + '</span></div>'
      + '<div class="trow-in"><div class="trow-t">' + esc(t.title) + '</div><div class="trow-m">' + (t.tag ? esc(t.tag) + ' · ' : '') + esc(t.speaker) + '</div></div>'
      + '<a class="trow-link" href="training.html#past">자료 보기 ›</a></div>';  // 12-28 올립: 드라이브로 바로 나가지 않고 가이드의 지난 연수 화면으로(거기서 과목별로 고름)
  }
  function acard(t) {
    var vid = /영상/.test(t.badge || '');
    return '<div class="acard" data-subj="' + esc(t.tag || '') + '"><div class="thumb">' + (t.thumb ? '<img src="' + t.thumb + '" alt="" loading="lazy">' : '')
      + (t.badge ? '<span class="badge ' + (vid ? 'dur' : 'soon') + '">' + esc(t.badge) + '</span>' : '') + '</div><div class="in">'
      + (t.tag ? '<span class="tag" data-subj="' + esc(t.tag) + '">' + esc(t.tag) + '</span>' : '') + '<div class="t">' + esc(t.title) + '</div>'
      + '<div class="m">' + fmtDate(t.date) + ' · ' + esc(t.speaker) + '</div><div class="d">' + esc(t.topic) + '</div>'
      + (t.materials ? '<div class="a"><a class="btn-o sm" href="' + t.materials + '" target="_blank" rel="noopener">연수 자료 보기 ↗</a></div>' : '') + '</div></div>';
  }
  function kindOf(p) { return p.type === 'update' ? '업데이트' : (p.tag || '이야기'); }
  function metaTags(p) {
    var t = '';
    if (new Date(p.date) > new Date()) t += '<span class="soonlbl">예정</span>';
    else if (p.draft) t += '<span class="soonlbl">초안</span>';
    return t;
  }
  function releaseItem(p) {
    // 영상 연결(videos)은 데이터에 남기되, 게시된 영상(dur 있음)만 화면에 보인다
    var tags = (p.videos || []).map(function (id) { var v = byId(id); return v && v.dur ? '<a class="chip" href="' + videoUrl(v.id) + '">' + TRI + ' ' + esc(v.title) + '</a>' : ''; }).join('');
    return '<li class="rel"><div class="date-row"><span class="date">' + fmtDate(p.date) + '</span>' + metaTags(p) + '</div>'
      + '<h3><a href="' + postUrl(p.id) + '">' + esc(p.title) + '</a></h3>'
      + '<p class="sum">' + esc(p.summary) + '</p>' + (tags ? '<div class="tags">' + tags + '</div>' : '') + '</li>';
  }
  var SHOW_DRAFTS = /[?&]draft/.test(location.search); // 초안(draft)은 숨김. 주소에 ?draft=1 을 붙이면 미리보기
  // minor(버그 수정·약관·문구 손질)는 목록에서 빼고 주소로만 열린다
  var published = function (list) { return list.filter(function (p) { return SHOW_DRAFTS || (!p.draft && !p.minor); }); };

  /* ---------- 페이지별 ---------- */
  var page = document.body.getAttribute('data-page');
  // 이야기 갈래 숨김(build.py HIDE_STORIES → body data-hide-stories): 소식 탭·홈 소식 칸에 업데이트만 보인다. 이야기 글은 주소로만 열린다
  // 리뷰용 주소(?draft=1)로 들어오면 숨긴 이야기·초안까지 다 보인다(10-13 올립: 블로그 리뷰 회의용). 일반 주소는 그대로 업데이트만
  var HIDE_STORIES = document.body.hasAttribute('data-hide-stories') && !SHOW_DRAFTS;  var NO_TRAINING = '지금은 모집 중인 연수가 없어요. 지난 연수 자료는 바로 볼 수 있어요.';

  if (page === 'home') {
    var open = TRAININGS.filter(function (t) { return t.form && new Date(t.date) >= new Date(); }).sort(function (a, b) { return a.date > b.date ? 1 : -1; });
    // 모집 중 줄(최대 3) + 2개 미만이면 지난 연수로 채움(1개→2줄, 0개→안내 한 줄+3줄) + 맨 아래 '지난 연수 보기' 링크
    var pastT = TRAININGS.filter(function (t) { return new Date(t.date) < new Date(); }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    var fill = open.length < 2 ? pastT.slice(0, 2 - open.length) : [];  // 12-22 올립: 3개씩 필요 없음 → 2개  // 10-15: 2개일 때도 1줄 채움(소식 상자와 높이 맞춘 뒤 생기던 흰 여백)
    var noteTxt = open.length ? (open.every(function (t) { return /zoom|온라인/i.test(t.place || ''); }) ? 'Zoom 온라인으로 열려요. ' : '') + '신청은 구글 설문으로 30초면 돼요.' : '';
    $('#home-training').innerHTML = '<div class="tbox">'
      + (open.length ? open.slice(0, 2).map(hrow).join('') : '<p class="tbox-empty">' + NO_TRAINING + '</p>')
      + (fill.length ? '<p class="tbox-cap">최근 지난 연수</p>' + fill.map(prow).join('') : '')
      + '<p class="tbox-note"><span>' + noteTxt + '</span><a href="training.html#past">지난 연수 자료 전체 보기 ›</a></p></div>';
    if (open.length > 2) $('#home-training').previousElementSibling.querySelector('a').textContent = '모집 중 ' + open.length + '개 모두 보기 ›';
    // 주제 타일(10-16): 묶음별 영상 수를 데이터에서 센다(숫자가 글에 박혀 낡지 않게)
    document.querySelectorAll('[data-count]').forEach(function (el) {
      var n = VIDEOS.filter(function (v) { return v.dur && v.cat === el.getAttribute('data-count'); }).length;
      el.textContent = n + '편';
    });
    // 홈 검색(10-16): 영상 제목·요약, AI 채점 안내 장 제목, 업데이트 글 제목을 한 번에. 서버 없이 페이지 안 데이터로
    var hq = $('#hq'), hres = $('#hs-res');
    if (hq && window.innerWidth < 480) hq.placeholder = '무엇이 궁금하세요? 예: 채점기준';  // 12-28 휴대폰 폭에서 안내 글자가 중간에 잘리던 것
    var INDEX = VIDEOS.filter(function (v) { return v.dur; }).map(function (v) { return { k: '영상', t: v.title, s: v.summary || '', m: v.dur, u: 'video-' + v.id + '.html' }; })
      .concat(published(POSTS).filter(function (p) { return p.type === 'update'; }).map(function (p) { return { k: '업데이트', t: p.title, s: p.summary || '', m: fmtDate(p.date), u: postUrl(p.id) }; }));
    INDEX.unshift({ k: '안내', t: '이용권 구매 방법', s: '학교 예산 학교장터 S2B 계좌이체 세금계산서 견적서 카드 결제 행정실 서류 영수증', m: '구매 순서', u: 'buy.html' });   // 12-30
    INDEX = (window.SEARCH_EXTRA || []).concat(INDEX)  // 과목별 채점 예시·선생님 사례(build_guide.py가 만듦)를 앞에: '영어'처럼 과목을 치면 예시가 먼저
      .concat((window.FAQ_CS || []).map(function (f) { return { k: '자주 묻는 질문', t: f.q, s: f.c + ' ' + f.s, m: f.c, u: 'faq.html#' + f.id }; }))  // 고객센터 FAQ 공개판(faq.html)
      .concat((window.MANUAL || []).map(function (c) { return { k: '매뉴얼', t: c.name, s: c.desc + ' ' + c.secs.join(' '), m: c.pages + '쪽', u: 'manual.html#' + c.id }; }))  // 매뉴얼 장별 PDF(11-20): 장 이름·차례로 찾는다
      .concat(TRAININGS.map(function (tr) { var past = new Date(tr.date) < new Date(); return { k: past ? '지난 연수' : '모집 중 연수', t: tr.title + (tr.tag ? ' · ' + tr.tag : ''), s: tr.topic || '', m: fmtDate(tr.date), u: past ? 'training.html#past' : 'training.html#open' }; }));
    var hsel = -1;
    var hsearch = function () {
      var q = hq.value.trim().toLowerCase(); hsel = -1;
      if (!q) { hres.hidden = true; hres.innerHTML = ''; return; }
      var hit = INDEX.map(function (it) {
        var tl = it.t.toLowerCase(), ti = tl.indexOf(q), si = it.s.toLowerCase().indexOf(q);
        var top = { '채점 예시': 0, '선생님 사례': 0, '모집 중 연수': 0, '자주 묻는 질문': 0, '영상': 1, '채점 가이드': 1, '업데이트': 2, '지난 연수': 2 };
        return { it: it, r: ti >= 0 ? top[it.k] : si >= 0 ? 3 + (top[it.k] || 0) / 2 : 9 };
      }).filter(function (x) { return x.r < 9; }).sort(function (a, b) { return a.r - b.r; }).slice(0, 10);
      hres.innerHTML = hit.length
        ? hit.map(function (x) { return '<a href="' + x.it.u + '"><span class="k">' + x.it.k + '</span><span class="t">' + esc(x.it.t) + '</span>' + (x.it.m ? '<span class="m">' + esc(x.it.m) + '</span>' : '') + '</a>'; }).join('')
        : '<p class="none">찾는 말이 없어요. 다른 말로 적어 보거나, 아래 주제에서 골라 보세요.</p>';
      hres.hidden = false;
    };
    hq.addEventListener('input', hsearch);
    hq.addEventListener('focus', function () { if (hq.value.trim()) hres.hidden = false; });
    document.addEventListener('click', function (e) { if (!e.target.closest('#hsearch')) hres.hidden = true; });
    hq.addEventListener('keydown', function (e) {
      var items = hres.querySelectorAll('a'); if (!items.length) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); hsel = (hsel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; items.forEach(function (el, i) { el.classList.toggle('on', i === hsel); }); }
      if (e.key === 'Escape') hres.hidden = true;
    });
    $('#hsearch').addEventListener('submit', function (e) { e.preventDefault(); var items = hres.querySelectorAll('a'); if (items.length) location.href = items[hsel < 0 ? 0 : hsel].getAttribute('href'); });
    // 내려가면서 칸이 하나씩 나타남(10-16). JS가 없으면 그냥 보이게, 있을 때만 숨겼다가 드러낸다. 움직임 줄이기 설정이면 바로 보임
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce && 'IntersectionObserver' in window) {
      var targets = [].concat([].slice.call(document.querySelectorAll('.tile')), [].slice.call(document.querySelectorAll('.first-in, .home-row > section')));
      targets.forEach(function (el, i) { el.classList.add('reveal'); el.style.setProperty('--d', ((i % 3) * 0.08) + 's'); });
      var io = new IntersectionObserver(function (es) { es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      targets.forEach(function (el) { io.observe(el); });
    }
    var ups = published(POSTS).filter(function (p) { return p.type === 'update'; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    // 소식 열은 소식 탭의 두 갈래(업데이트 / 이야기)를 그대로: 업데이트 2건 + 최신 이야기 1건(작은 썸네일 줄)
    var stories = HIDE_STORIES ? [] : published(POSTS).filter(function (p) { return p.type === 'story'; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 2);
    var storyRow = stories.length ? '<div class="nb-cap">이야기</div>' + stories.map(function (story) {
      return '<a class="srow" href="' + (story.link || postUrl(story.id)) + '">'
        + '<span class="srow-th">' + (story.thumb ? '<img src="' + story.thumb + '" alt="" loading="lazy">' : '') + '</span>'
        + '<span class="srow-in"><span class="meta"><span class="kind story" data-tag="' + esc(story.tag || '') + '">' + kindOf(story) + '</span>' + fmtDate(story.date) + '</span>'
        + '<span class="srow-t">' + esc(story.title) + '</span></span></a>'; }).join('') : '';
    // 이야기를 숨긴 동안은 업데이트 3건으로 칸을 채운다
    $('#home-updates').innerHTML = '<div class="newsbox">'
      + (ups.length ? '<div class="nb-cap">업데이트</div><ul class="timeline">' + ups.slice(0, 2).map(function (p) { return releaseItem(p).replace(/<div class="tags">.*?<\/div><\/li>$/, '</li>'); })  /* 12-22 올립: 홈은 영상 칩 빼고 */.join('') + '</ul>' : '<div class="empty">업데이트 소식이 아직 없어요.</div>')
      + storyRow + '</div>';
  }

  if (page === 'learn') {
    var SETEUK_GO = '<a class="go-card" data-cat="record" href="seteuk-ai.html"><span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg></span>'
      + '<span class="go-t"><b>세특 AI 작성법</b><span>수행평가 채점 결과로 세특 초안을 만들고 다듬어 내려받기까지, 글로 알아봐요.</span></span><span class="go-more">전체 보기 ›</span></a>';
    var BUY_GO = '<a class="go-card" data-cat="account" href="buy.html"><span class="ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg></span>'
      + '<span class="go-t"><b>이용권 구매 방법</b><span>학교장터 · 계좌이체 · 카드로 구매하는 순서를 메일 예시와 함께 알아봐요.</span></span><span class="go-more">전체 보기 ›</span></a>';
    var side = $('#side-cats'), main = $('#learn-main');
    var keys = Object.keys(CATS);
    side.innerHTML = keys.map(function (k) {
      var n = k === 'start' ? startList().length : VIDEOS.filter(function (v) { return v.cat === k; }).length;
      return '<a href="#' + k + '" data-cat="' + k + '"><span class="ico" data-ic="' + k + '" style="color:var(--i-' + k + ')"></span>' + esc(CATS[k].name) + '</a>';
    }).join('');

    // 추천 재생목록 = 시작하기
    var start = startList();
    var first = start[0];
    var html = '<section class="featured" id="start"><div class="player" id="player">' + playerInner(first) + '</div>'
      + '<div class="playlist"><h2>' + esc(CATS.start.name) + '<small>동영상 ' + start.length + '개</small></h2><ul>'
      + start.map(function (v, i) { return '<li><a href="' + videoUrl(v.id, 'from=start') + '" data-pl="' + v.id + '"' + (i === 0 ? ' class="on"' : '') + '>' + TRI + '<span>' + esc(v.title) + '</span><span class="dur">' + (v.dur ? esc(v.dur) : '준비 중') + '</span></a></li>'; }).join('')
      + '</ul><p class="pl-note">학생 계정·수업 준비는 <a href="#class">수업·참여 학생</a> · <a href="#school">학교 설정</a>에서 봐요.</p></div></section>';

    // 최근 업데이트된 기능 (since가 90일 이내) — 갈래가 아니라 구분 섹션
    var cut = Date.now() - 90 * 864e5;
    var recent = VIDEOS.filter(function (v) { return v.since && new Date(v.since).getTime() >= cut; }).sort(function (a, b) { return a.since < b.since ? 1 : -1; });
    if (recent.length) {
      var startLink = side.querySelector('a[data-cat="start"]');
      startLink.insertAdjacentHTML('afterend', '<a href="#recent" data-cat="recent"><span class="ico" data-ic="recent" style="color:var(--blue)"></span>새 기능</a>');
    }
    if (recent.length) html += '<section class="sec recent" id="recent"><div class="sec-h"><h2>새 기능<small>' + recent.length + '개</small></h2><a href="news.html#update">업데이트 소식 보기 ›</a></div>'
      + '<div class="grid">' + recent.map(vcard).join('') + '</div></section>';

    keys.slice(1).forEach(function (k) {
      var list = VIDEOS.filter(function (v) { return v.cat === k; });
      html += '<section class="sec" id="' + k + '"><div class="sec-h"><h2>' + esc(CATS[k].name) + '<small>동영상 ' + list.length + '개</small></h2></div>'
        + (k === 'record' ? SETEUK_GO : k === 'account' ? BUY_GO : '')   // 12-10: 생기부 구역 맨 위 → 세특 AI 작성법
        + '<div class="grid">' + list.map(vcard).join('') + '</div></section>';
    });
    main.innerHTML = html;

    // 재생목록 높이 = 플레이어 높이 (넘치면 목록 안에서 스크롤)
    var fit = function () { var pl = $('#player'), box = $('.playlist'); if (pl && box) box.style.height = pl.offsetHeight + 'px'; };
    fit(); window.addEventListener('resize', fit);
    if (window.matchMedia('(max-width:900px)').matches) $('.playlist').style.height = '';
    window.matchMedia('(max-width:900px)').addEventListener('change', function (e) { if (e.matches) $('.playlist').style.height = ''; else fit(); });

    // 검색: 제목 부분 일치
    var q = $('#q');
    q.addEventListener('input', function () {
      var s = q.value.trim().toLowerCase();
      document.querySelectorAll('.vcard').forEach(function (c) { c.classList.toggle('hidden', s && c.getAttribute('data-title').toLowerCase().indexOf(s) < 0); });
      document.querySelectorAll('#learn-main .sec').forEach(function (sec) {
        var vis = sec.querySelectorAll('.vcard:not(.hidden)').length;
        sec.style.display = vis ? '' : 'none';
      });
      $('#start').style.display = s ? 'none' : '';
    });
    // 사이드 활성 표시
    var mark = function () { var h = location.hash.replace('#', '') || 'start'; side.querySelectorAll('a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-cat') === h); }); };
    window.addEventListener('hashchange', mark); mark();
  }

  if (page === 'training') {
    var now = new Date();
    var openT = TRAININGS.filter(function (t) { return t.form && new Date(t.date) >= now; }).sort(function (a, b) { return a.date > b.date ? 1 : -1; });
    var pastT = TRAININGS.filter(function (t) { return !t.form || new Date(t.date) < now; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    $('#t-open').innerHTML = openT.length ? '<div class="tlist">' + openT.map(tcard).join('') + '</div>' : '<div class="empty">' + NO_TRAINING + '<a class="btn-o sm" href="#past">지난 연수 자료 보기</a></div>';
    $('#t-past').innerHTML = pastT.length ? '<div class="grid">' + pastT.map(acard).join('') + '</div>' : '<div class="empty">지난 연수 자료가 아직 없어요.</div>';
    
    // 과목 필터 (지난 연수)
    var subjects = [];
    pastT.forEach(function (t) { if (t.tag && subjects.indexOf(t.tag) < 0) subjects.push(t.tag); });
    var fl = $('#t-filter');
    if (fl && subjects.length) {
      fl.innerHTML = '<a class="chip on" href="#past" data-f="">전체<span class="n">' + pastT.length + '</span></a>' + subjects.map(function (sj) {
        var n = pastT.filter(function (t) { return t.tag === sj; }).length;
        return '<a class="chip" href="#past" data-f="' + esc(sj) + '" data-subj="' + esc(sj) + '">' + esc(sj) + '<span class="n">' + n + '</span></a>';
      }).join('');
      fl.addEventListener('click', function (e) {
        var c = e.target.closest('.chip'); if (!c) return;
        e.preventDefault();
        var f = c.getAttribute('data-f');
        fl.querySelectorAll('.chip').forEach(function (x) { x.classList.toggle('on', x === c); });
        document.querySelectorAll('#t-past .acard').forEach(function (card) { card.classList.toggle('hidden', !!f && card.getAttribute('data-subj') !== f); });
      });
    }
    var R = window.REVIEWS;
    if (R) $('#t-reviews').innerHTML = '<div class="stats"><div class="hd"><b>' + esc(R.headline) + '</b><span>' + esc(R.note) + '</span></div><div class="st">'
      + R.stats.map(function (x) { return '<div><b>' + x[0] + '</b><span>' + esc(x[1]) + '</span></div>'; }).join('') + '</div></div>'
      + '<ul class="quotes">' + R.quotes.map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('') + '</ul>';
    // 특징 카드·혜택 배너에 스티커 그림
    document.querySelectorAll('[data-art]').forEach(function (el) {
      var t = el.getAttribute('data-tint') || 'grading', art = ART[el.getAttribute('data-art')] || '';
      if (el.classList.contains('fi')) { el.style.setProperty('--t', 'var(--t-' + t + ')'); el.style.setProperty('--i', 'var(--i-' + t + ')'); el.innerHTML = art; return; }
      el.insertAdjacentHTML('afterbegin', '<div class="fi" style="--t:var(--t-' + t + ');--i:var(--i-' + t + ')">' + art + '</div>');
    });
    // 실습 준비는 연수 참가자용(PPT QR → #practice)이라 목록에 두지 않는다(10-13 올립: 다른 항목과 결이 다름). 주소로 들어오면 그때만 목록에 보인다
    var practiceLink = $('[data-sub="practice"]');
    var togglePractice = function () { practiceLink.style.display = location.hash === '#practice' ? '' : 'none'; };
    window.addEventListener('hashchange', togglePractice); togglePractice();
    subtabs(['open', 'past', 'practice', 'school', 'instructor', 'adopt']);
  }

  // 사용법 갈래(영상 · 매뉴얼 · 자주 묻는 질문)를 바꿔도 보던 기능에 머문다(11-20). 대응표 = data/manual.js HELP_MAP
  var subnav = document.querySelector('.sub');
  if (subnav && window.HELP_MAP) subnav.addEventListener('click', function (ev) {
    var a = ev.target.closest('a'); if (!a || a.classList.contains('on')) return;
    var K = { learn: 'v', manual: 'm', faq: 'f' }, to = a.getAttribute('href').replace('.html', '');
    var on = document.querySelector('.side .cats a.on');
    var cur = page === 'learn' ? location.hash.replace('#', '') : ((window.scrollY > 40 || location.hash) && on ? on.getAttribute('data-cat') : '');
    var t = (HELP_MAP[K[page] + '2' + K[to]] || {})[decodeURIComponent(cur)];
    if (t) { ev.preventDefault(); location.href = a.getAttribute('href') + '#' + t; }
  });

  if (page === 'faq') {
    // 왼쪽 분류 목록 활성 표시 + 주소(#q-…)로 들어오면 그 질문을 펼쳐서 보여 준다
    var fside = $('#faq-cats');
    var fmark = function () {
      var h = location.hash.replace('#', ''); try { h = decodeURIComponent(h); } catch (e) {}   // 한글 분류 주소(#c-수행평가-채점)는 인코딩돼 온다
      var d = h && document.getElementById(h);
      if (d && d.tagName === 'DETAILS') { d.open = true; h = d.closest('section').id; }
      if (!h) h = fside.querySelector('a') ? fside.querySelector('a').getAttribute('data-cat') : '';
      fside.querySelectorAll('a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-cat') === h); });
    };
    window.addEventListener('hashchange', fmark); fmark();
    // 질문을 펼치면 주소에 남긴다(복사해서 보낼 수 있게)
    document.querySelectorAll('#faq-main details').forEach(function (d) { d.addEventListener('toggle', function () { if (d.open) history.replaceState(null, '', '#' + d.id); }); });
    // 검색: 질문·답에 들어 있는 말로 거른다(사용법 영상 탭 검색과 같은 방식). 걸린 질문은 펼쳐서 답까지 바로 보이게, 비는 분류는 숨김
    var fq = $('#fq'), fnone = $('#faq-none');
    var fsecs = [].slice.call(document.querySelectorAll('#faq-main section'));
    fq.addEventListener('input', function () {
      var s = fq.value.trim().toLowerCase(), total = 0;
      fsecs.forEach(function (sec) {
        var vis = 0;
        sec.querySelectorAll('details').forEach(function (d) {
          var hit = !s || d.textContent.toLowerCase().indexOf(s) >= 0;
          d.hidden = !hit; if (hit) vis++;
          if (s && hit) d.open = true; else if (!s) d.open = false;
        });
        sec.style.display = vis ? '' : 'none'; total += vis;
        var a = fside.querySelector('a[data-cat="' + sec.id + '"]'); if (a) { a.style.display = vis ? '' : 'none'; var n = a.querySelector('.n'); if (n) n.textContent = vis; }
      });
      fnone.hidden = !(s && total === 0);
    });
  }

  if (page === 'manual') {
    // 왼쪽 장 목록 활성 표시(주소 #m07 또는 화면에 보이는 장)
    var mside = $('#man-cats'), mcards = [].slice.call(document.querySelectorAll('#man-main .mcard[id]'));
    var mset = function (id) { mside.querySelectorAll('a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-cat') === id); }); };
    var mlock = 0;   // 목록을 눌러 이동한 직후에는 누른 장을 그대로 표시(맨 아래 장은 화면 위까지 못 올라온다)
    var mscroll = function () {
      if (Date.now() < mlock) return;
      var cur = mcards[0];
      mcards.forEach(function (c) { if (c.getBoundingClientRect().top < 200) cur = c; });
      if (cur) mset(cur.id);
    };
    mside.addEventListener('click', function (ev) {
      var a = ev.target.closest('a[data-cat]'); if (!a) return;
      mlock = Date.now() + 900; mset(a.getAttribute('data-cat'));
    });
    window.addEventListener('scroll', mscroll, { passive: true }); mscroll();
    // 검색(11-20): 장 이름 · 설명 · 차례 · 같은 기능의 영상 제목으로 거른다(영상 · FAQ 갈래의 검색과 같은 방식). 안 걸린 장은 왼쪽 목록에서도 숨김
    var mq = $('#mq'), mnone = $('#man-none'), mall = document.querySelector('#man-main .mcard-all');
    mq.addEventListener('input', function () {
      var s = mq.value.trim().toLowerCase(), total = 0;
      mcards.forEach(function (c) {
        var hit = !s || c.textContent.toLowerCase().indexOf(s) >= 0;
        c.style.display = hit ? '' : 'none'; if (hit) total++;
        var a = mside.querySelector('a[data-cat="' + c.id + '"]'); if (a) a.style.display = hit ? '' : 'none';
      });
      if (mall) mall.style.display = s ? 'none' : '';
      mnone.hidden = !(s && total === 0);
      mscroll();
    });
  }

  if (page === 'news') {
    var ups2 = published(POSTS).filter(function (p) { return p.type === 'update'; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    var st = published(POSTS).filter(function (p) { return p.type === 'story'; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    $('#n-update').innerHTML = ups2.length ? '<ul class="timeline">' + ups2.map(releaseItem).join('') + '</ul>' : '<div class="empty">업데이트 소식이 아직 없어요.</div>';
    $('#c-update').textContent = ups2.length;
    if (HIDE_STORIES) {   // 이야기 갈래를 왼쪽 목록·화면에서 뺀다(업데이트만)
      $('[data-sub="story"]').remove(); $('#pane-story').remove();
      subtabs(['update']);
    } else {
    $('#n-story').innerHTML = st.length ? '<div class="grid">' + st.map(pcard).join('') + '</div>' : '<div class="empty">이야기가 아직 없어요.</div>';
    $('#c-story').textContent = st.length;
    // 이야기 태그 필터
    var tags = []; st.forEach(function (p) { if (p.tag && tags.indexOf(p.tag) < 0) tags.push(p.tag); });
    var nf = $('#n-filter');
    if (nf && tags.length > 1) {
      nf.innerHTML = '<a class="chip on" href="#story" data-f="">전체<span class="n">' + st.length + '</span></a>' + tags.map(function (t) {
        return '<a class="chip" href="#story" data-f="' + esc(t) + '" data-tag="' + esc(t) + '">#' + esc(t) + '<span class="n">' + st.filter(function (p) { return p.tag === t; }).length + '</span></a>';
      }).join('');
      nf.addEventListener('click', function (e) {
        var c = e.target.closest('.chip'); if (!c) return; e.preventDefault();
        var f = c.getAttribute('data-f');
        nf.querySelectorAll('.chip').forEach(function (x) { x.classList.toggle('on', x === c); });
        document.querySelectorAll('#n-story .pcard').forEach(function (card) { card.style.display = (!f || card.getAttribute('data-tag') === f) ? '' : 'none'; });
      });
    }
    subtabs(['update', 'story']);
    }
  }

  if (page === 'video') {
    // 목록에 없는 주소(예: 배포 직후 옛 목록이 캐시된 경우)는 다른 영상 대신 '준비 중'으로 보인다
    var vq = pageId('v'); if (window.ALIAS && ALIAS[vq]) vq = ALIAS[vq]; // 예전 시작하기 전용 주소 → 짝 영상
    var v = byId(vq) || { id: '', cat: 'start', title: '준비 중인 영상', dur: null, screen: '—' };
    var fromStart = qs('from') === 'start' || v.cat === 'start';
    document.title = (v.seo || v.title) + (v.seoNoSuffix ? '' : ' · 클리포 가이드'); // 검색 제목(seo)이 있으면 그것으로 — build.py와 같게
    if (v.id) document.body.setAttribute('data-share', videoUrl(v.id));
    $('#crumb').innerHTML = '<a href="learn.html">사용법</a> › <a href="learn.html">영상</a> › <a href="learn.html#' + v.cat + '">' + esc(CATS[v.cat].name) + '</a>';
    $('#player').innerHTML = playerInner(v, true); // 상세는 바로 재생 — 대표 이미지를 띄우지 않는다(잠깐 비쳐 옛 화면처럼 보임, 샐리 11-04)
    $('#v-title').textContent = v.h1 || v.title;
    $('#v-meta').innerHTML = '<span class="kind">' + esc(CATS[v.cat].name) + '</span><span>' + (v.dur ? esc(v.dur) : '준비 중') + '</span><span>관련 화면: ' + esc(v.screen) + '</span>';
    $('#v-body').innerHTML = (v.cta ? V_CTA : '') + (v.summary ? '<p>' + esc(v.summary) + '</p>' : '<p>영상 요약은 대본이 확정되면 들어가요.</p>') + howtoHtml(v);
    // 같은 탭 재생목록 전체를 순서대로, 지금 보는 영상은 표시. 준비 중인 영상은 빼되 지금 영상은 남긴다
    // 시작하기에서 들어왔으면 시작하기 순서로(09-29)
    var rel = fromStart ? startList() : VIDEOS.filter(function (x) { return x.cat === v.cat && (x.dur || x.id === v.id); });
    var at = rel.indexOf(v);
    var relH = $('#v-related').previousElementSibling;
    if (relH && at > -1) relH.textContent = (fromStart ? CATS.start.name : CATS[v.cat].name) + ' · ' + (at + 1) + '/' + rel.length;
    var fromQ = fromStart ? 'from=start' : '';
    $('#v-related').innerHTML = rel.map(function (x) {
      // 썸네일 = 배우기 카드와 같은 묶음별 파스텔 + 스티커 그림
      var art = (x.art && ART[x.art]) || ART['cat_' + x.cat] || '';
      var on = x.id === v.id ? ' class="on" aria-current="page"' : '';
      return '<li><a href="' + videoUrl(x.id, fromQ) + '"' + on + '><span class="vthumb" data-cat="' + esc(x.cat) + '">' + art + '</span>'
        + '<span class="vt">' + esc(x.title) + '</span><span class="dur">' + (x.dur ? esc(x.dur) : '준비 중') + '</span></a></li>'; }).join('') || '<li><span class="empty">같은 묶음의 다른 영상이 없어요.</span></li>';
    var posts = published(POSTS).filter(function (p) { return (p.videos || []).indexOf(v.id) > -1; });
    $('#v-posts').innerHTML = posts.length ? posts.map(function (p) { return '<li><a href="' + postUrl(p.id) + '"><span class="kind ' + p.type + '">' + kindOf(p) + '</span><span>' + esc(p.title) + '</span></a></li>'; }).join('') : '<li><span style="color:var(--mute);font-size:14px">관련 글이 없어요.</span></li>';
    endCard(v, rel, fromStart);
    var gch = v.guide || (window.GUIDE_BY_CAT || {})[v.cat];
    if (gch && window.GUIDE_CH && GUIDE_CH[gch]) {
      var g = $('#v-guide'); g.style.display = '';
      g.innerHTML = '<span class="ic">ⓘ</span><span>원리와 요령은 채점 가이드의 <a href="scoring/' + gch + '">' + esc(GUIDE_CH[gch]) + ' ›</a>에서 더 자세히 볼 수 있어요.</span>';
    }
  }

  if (page === 'post') {
    var p = null; for (var i = 0; i < POSTS.length; i++) if (POSTS[i].id === pageId('p')) p = POSTS[i];
    p = p || POSTS[0];
    document.title = p.title + ' · 클리포 가이드';
    document.body.setAttribute('data-share', postUrl(p.id));
    var kindName = p.type === 'update' ? '업데이트' : '이야기';
    $('#crumb').innerHTML = '<a href="news.html">소식</a> › <a href="news.html#' + p.type + '">' + kindName + '</a>';
    $('#p-title').textContent = p.title;
    $('#p-meta').innerHTML = '<span class="kind ' + p.type + '" data-tag="' + esc(p.tag || '') + '">' + kindOf(p) + '</span><span>' + fmtDate(p.date) + '</span>' + metaTags(p)
      + (p.notice ? '<a class="chip" href="' + p.notice + '" target="_blank" rel="noopener">서비스 공지 보기 ↗</a>' : '');
    $('#p-lead').textContent = p.summary || '';
    $('#p-body').innerHTML = (p.body || []).join('');
    var pics = p.photos || (p.hero ? [p.hero] : []); // 실제 사진만. 수치 카드 썸네일은 제목과 겹쳐서 상세엔 안 보인다
    if (pics.length) {
      var h = $('#p-hero'); h.style.display = '';
      h.innerHTML = pics.map(function (src, i) { return '<img src="' + src + '" alt="" class="' + (i ? '' : 'on') + '"' + (i ? ' loading="lazy"' : '') + '>'; }).join('')
        + (pics.length > 1 ? '<div class="dots">' + pics.map(function (_, i) { return '<button type="button" aria-label="' + (i + 1) + '번째 사진" class="' + (i ? '' : 'on') + '"></button>'; }).join('') + '</div>' : '');
      if (pics.length > 1) {
        var cur = 0, imgs = h.querySelectorAll('img'), dots = h.querySelectorAll('.dots button'), timer = null;
        var show = function (n) { cur = (n + imgs.length) % imgs.length; imgs.forEach(function (el, i) { el.classList.toggle('on', i === cur); }); dots.forEach(function (el, i) { el.classList.toggle('on', i === cur); }); };
        var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var play = function () { if (!reduce) { clearInterval(timer); timer = setInterval(function () { show(cur + 1); }, 4000); } };
        dots.forEach(function (d, i) { d.addEventListener('click', function () { show(i); play(); }); });
        play();
      }
    }
    // 이어서 보기: 게시된 관련 영상(dur 있음) 먼저, 남는 자리는 같은 갈래의 다른 글(같은 태그 우선, 최신순)로 3장
    var pv = (p.videos || []).map(byId).filter(function (x) { return x && x.dur; });
    var others = published(POSTS).filter(function (x) { return x.type === p.type && x.id !== p.id; })
      .sort(function (a, b) {
        var ta = (p.tag && a.tag === p.tag) ? 1 : 0, tb = (p.tag && b.tag === p.tag) ? 1 : 0;
        return tb - ta || (a.date < b.date ? 1 : -1);
      });
    var items = pv.slice(0, 3).map(vcard).concat(others.slice(0, Math.max(0, 3 - pv.length)).map(pcard));
    if (items.length) {
      $('#p-more-list').innerHTML = items.join('');
      $('#p-more-all').href = 'news.html#' + p.type;
      $('#p-more').style.display = '';
    }
  }

  // 공유: 휴대폰은 공유 창, PC는 주소 복사 + 토스트. 주소는 글·영상의 고유 주소(재생목록·초안 표시는 뺀다)
  var shareBtn = $('#share');
  if (shareBtn) {
    var sid = document.body.getAttribute('data-share') || '';
    var surl = sid ? new URL(sid, location.href).href : location.href;
    var toast = function (msg) {
      var t = $('#toast');
      if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
      t.textContent = msg; t.classList.add('on');
      clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove('on'); }, 2200);
    };
    // 퍼지는지 보기(10-26 올립): 공유로 나간 링크엔 출처 표시(utm)를 붙여 GA에서 '공유로 들어온 방문'을 따로 센다.
    // 휴대폰 공유 창 = guide_share / mobile, PC 링크 복사 = guide_share / copy. 공유 버튼 누름은 GA 'share' 이벤트로
    var tagged = function (medium) { var u = new URL(surl); u.searchParams.set('utm_source', 'guide_share'); u.searchParams.set('utm_medium', medium); u.searchParams.set('utm_campaign', 'guide'); return u.href; };
    var track = function (method) { if (window.gtag) gtag('event', 'share', { method: method, content_type: document.body.getAttribute('data-page') || '', item_id: sid || location.pathname }); };
    shareBtn.addEventListener('click', function () {
      if (navigator.share && window.matchMedia('(pointer:coarse)').matches) { track('mobile'); navigator.share({ title: document.title, url: tagged('mobile') }).catch(function () {}); return; }
      track('copy');
      var link = tagged('copy');
      var done = function () { toast('링크를 복사했어요'); };
      var fail = function () { toast('주소창의 주소를 복사해 주세요'); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(done, fail);
      else { var ta = document.createElement('textarea'); ta.value = link; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) { fail(); } ta.remove(); }
    });
  }

  // 복사 버튼(연수 · 실습 준비의 프롬프트): data-copy="요소 id" → 그 글을 복사하고 토스트
  document.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var el = document.getElementById(b.getAttribute('data-copy')); if (!el) return;
      var text = el.textContent;
      var say = function (msg) {
        var t = $('#toast');
        if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
        t.textContent = msg; t.classList.add('on');
        clearTimeout(say.t); say.t = setTimeout(function () { t.classList.remove('on'); }, 2200);
      };
      var done = function () { say('복사했어요. AI 입력창에 붙여 넣어요'); };
      var fail = function () { say('글을 길게 눌러 직접 복사해 주세요'); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fail);
      else { var ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) { fail(); } ta.remove(); }
    });
  });

  // 왼쪽 열 아이콘 채우기
  function fillIcons() { if (!window.ICONS) return; document.querySelectorAll('.ico[data-ic]').forEach(function (el) { if (!el.firstChild && ICONS[el.getAttribute('data-ic')]) el.innerHTML = ICONS[el.getAttribute('data-ic')]; }); }
  fillIcons();

  // 영상 끝 '다음 영상 보기' — 다음 = v.next(묶음을 건너 잇는 이론 R0→R1→R2 등), 없으면 같은 묶음의 다음 영상.
  // 마지막 영상이면 배우기 목록으로. 자동 넘김은 하지 않는다(선생님이 멈춰 따라 하는 흐름을 끊지 않게). 상세 화면은 열면 음소거로 바로 재생(11-04)
  function endCard(v, rel, fromStart) {
    var vid = $('#player video'); if (!vid) return;
    // 다음 영상 — 같은 목록의 다음 → 목록 끝이면 다음 탭의 첫 영상(마지막 탭이면 첫 탭으로)
    var ready = function (x) { return x && x.dur; };
    var i = rel.indexOf(v), nx = null;
    for (var j = i + 1; j < rel.length && !nx; j++) if (ready(rel[j]) && rel[j].id !== v.id) nx = rel[j];
    var nxStart = fromStart && !!nx;
    if (!nx) {
      var cats = Object.keys(CATS).filter(function (k) { return k !== 'start'; });
      var ci = fromStart ? -1 : cats.indexOf(v.cat);
      for (var step = 1; step <= cats.length && !nx; step++) {
        var k = cats[(ci + step + cats.length) % cats.length];
        nx = VIDEOS.filter(function (x) { return x.cat === k && ready(x) && x.id !== v.id; })[0] || null;
      }
    }
    // 상세 화면을 열면 바로 재생 — 처음엔 음소거(갑자기 소리 나면 놀라니까, 올립 11-04). 왼쪽 위 「소리 켜기」로 켠다.
    // 한 번 소리를 켜면 같은 창에서 다음 영상도 소리 켠 채로 시도하고, 브라우저가 막으면 음소거로 다시 재생한다
    var SND = 'clipo_video_sound';
    var wantSound = false; try { wantSound = sessionStorage.getItem(SND) === 'on'; } catch (e) {}
    var unmuteBtn = document.createElement('button');
    unmuteBtn.type = 'button'; unmuteBtn.className = 'unmute';
    unmuteBtn.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m22 9-6 6M16 9l6 6"/></svg>소리 켜기';
    var syncBtn = function () {
      if (vid.muted || vid.volume === 0) { if (!unmuteBtn.parentNode) $('#player').appendChild(unmuteBtn); }
      else if (unmuteBtn.parentNode) unmuteBtn.remove();
    };
    unmuteBtn.addEventListener('click', function () {
      vid.muted = false; if (vid.volume === 0) vid.volume = 1;
      if (vid.paused) { var p2 = vid.play(); if (p2 && p2.catch) p2.catch(function () {}); }
    });
    vid.addEventListener('volumechange', function () {
      try { sessionStorage.setItem(SND, vid.muted || vid.volume === 0 ? 'off' : 'on'); } catch (e) {}
      syncBtn();
    });
    vid.addEventListener('ended', function () { if (unmuteBtn.parentNode) unmuteBtn.remove(); });
    vid.addEventListener('play', syncBtn);
    vid.muted = !wantSound;
    var pr = vid.play();
    var showPoster = function () { var ps = vid.getAttribute('data-poster'); if (ps && vid.paused && !vid.currentTime) vid.setAttribute('poster', ps); };
    if (pr && pr.catch) pr.catch(function () {
      if (!vid.muted) { vid.muted = true; var p3 = vid.play(); if (p3 && p3.catch) p3.catch(showPoster); }
      else showPoster();
    });
    syncBtn();
    vid.addEventListener('ended', function () {
      var old = $('#player .endcard'); if (old) old.remove();
      var c = document.createElement('div'); c.className = 'endcard';
      c.innerHTML = nx
        ? '<div class="ec-in"><span class="ec-k">다음 영상</span>'
          + (nx.poster ? '<img class="ec-img" src="' + nx.poster + '" alt="">' : '')
          + '<b class="ec-t">' + esc(nx.title) + '</b><span class="ec-d">' + esc(CATS[nx.cat].name) + ' · ' + esc(nx.dur) + '</span>'
          + '<div class="ec-b"><button type="button" class="btn-o sm" data-replay>다시 보기</button><a class="btn sm" href="' + videoUrl(nx.id, (nxStart ? 'from=start&' : '') + 'play=1') + '">다음 영상 보기</a></div></div>'
        : '<div class="ec-in"><b class="ec-t">' + esc(fromStart ? CATS.start.name : CATS[v.cat].name) + ' 영상을 다 봤어요</b>'
          + '<div class="ec-b"><button type="button" class="btn-o sm" data-replay>다시 보기</button><a class="btn sm" href="learn.html">사용법 영상 목록으로</a></div></div>';
      c.querySelector('[data-replay]').addEventListener('click', function () { c.remove(); vid.currentTime = 0; vid.play(); });
      $('#player').appendChild(c);
    });
    vid.addEventListener('play', function () { var o = $('#player .endcard'); if (o) o.remove(); });
  }

  function playerInner(v, autoplay) {
    // autoplay(상세 화면): 대표 이미지 없이, 영상 첫 장면(흰 바탕 제목 카드)과 같은 밝은 바탕으로 시작
    if (v && v.mp4) return '<video controls preload="' + (autoplay ? 'auto' : 'metadata') + '" playsinline' + (v.poster && !autoplay ? ' poster="' + v.poster + '"' : '') + (v.poster ? ' data-poster="' + v.poster + '"' : '') + ' style="position:absolute;inset:0;width:100%;height:100%;background:' + (autoplay ? '#f7f9fd' : '#000') + '"><source src="' + v.mp4 + '" type="video/mp4"></video>';
    if (v && v.yt) return '<iframe src="https://www.youtube.com/embed/' + v.yt + '" title="' + esc(v.title) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
    return '<div class="ico">' + PLAY + '</div><div>' + (v ? esc(v.title) : '') + '</div><div style="font-size:14px;opacity:.75;line-height:1.5;text-align:center">준비 중이에요.</div>';
  }
  function subtabs(keys) {
    keys = keys.filter(function (k) { return $('#pane-' + k); });  // 빌드에서 숨긴 칸(학교 도입)은 건너뜀
    var show = function () {
      var h = location.hash.replace('#', '');
      if (keys.indexOf(h) < 0) h = keys[0];
      keys.forEach(function (k) {
        $('#pane-' + k).style.display = k === h ? '' : 'none';
        $('[data-sub="' + k + '"]').classList.toggle('on', k === h);
      });
    };
    window.addEventListener('hashchange', show); show();
  }

  // 12-22 선생님 설문 이야기(teacher-voice · 홈 칸): 글은 HTML에 그대로, 여기서는 움직임만(숫자 올라감 · 막대 · 후기 넘김 · 갈래 칩)
  document.querySelectorAll('.lv').forEach(function (lv) {
    lv.classList.add('lv-js');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var nums = lv.querySelectorAll('[data-to]');
    var start = function () {
      if (lv.classList.contains('lv-in')) return;
      lv.classList.add('lv-in');
      if (reduce) return;
      var t0 = Date.now();
      nums.forEach(function (el) { el.textContent = '0'; });
      var tick = setInterval(function () {
        var p = Math.min(1, (Date.now() - t0) / 1400), e = 1 - Math.pow(1 - p, 3);
        nums.forEach(function (el) { var v = parseFloat(el.getAttribute('data-to')); el.textContent = (v * e).toFixed(+el.getAttribute('data-dec')); });
        if (p >= 1) clearInterval(tick);
      }, 40);
    };
    if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { if (es.some(function (x) { return x.isIntersecting; })) { start(); io.disconnect(); } }, { threshold: 0.15 }); io.observe(lv.querySelector('.lv-sec,.lv-hgrid') || lv); } else start();
    var rot = lv.querySelector('[data-lv-rot]'); if (!rot) return;
    var all = [].slice.call(rot.querySelectorAll('.lv-q')), ctrl = rot.querySelector('.lv-ctrl'), dots = rot.querySelector('.lv-dots'), pos = rot.querySelector('.lv-pos');
    var cat = '', list = all, i = 0, paused = false;
    var show = function (n) {
      i = (n + list.length) % list.length;
      all.forEach(function (q) { q.classList.remove('on'); });
      list[i].classList.add('on');
      dots.innerHTML = list.map(function (q, j) { return '<button type="button" class="' + (j === i ? 'on' : '') + '" aria-label="' + (j + 1) + '번째 후기"></button>'; }).join('');
      pos.textContent = (i + 1) + ' / ' + list.length;
    };
    ctrl.hidden = false;
    rot.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-d')) show(i + +b.getAttribute('data-d'));
      else if (b.parentNode === dots) show([].indexOf.call(dots.children, b));
    });
    rot.addEventListener('mouseenter', function () { paused = true; });
    rot.addEventListener('mouseleave', function () { paused = false; });
    var chips = lv.querySelector('.lv-chips');
    if (chips) chips.addEventListener('click', function (e) {
      var c = e.target.closest('.lv-chip'); if (!c) return;
      chips.querySelectorAll('.lv-chip').forEach(function (x) { x.classList.toggle('on', x === c); });
      cat = c.getAttribute('data-k');
      list = cat ? all.filter(function (q) { return q.getAttribute('data-k') === cat; }) : all;
      show(0);
    });
    show(0);
    if (!reduce) setInterval(function () { if (!paused && !document.hidden) show(i + 1); }, 5000);
  });
})();
