// 배우기 탭 영상 데이터. 제목은 가안(docs/video_backlog.md와 동기화).
// since: 이 기능이 업데이트된 날짜(YYYY-MM-DD). 있으면 배우기 '최근 업데이트된 기능'에 90일간 노출. art: 카드 그림 키(data/art.js). mp4: 직접 재생 파일(있으면 yt보다 우선). dur: "1:20" 게시됨 / null 준비 중. yt: 유튜브 ID(게시 후). screen: 관련 제품 화면(2단계 맥락 링크용).
window.CATS = {
  start:   { name: '시작하기',      desc: '한 학기 흐름 순서로 보는 재생목록' },
  class:   { name: '수업·참여 학생', desc: '수업 만들기, 참여 학생, 수업 보관' },
  design:  { name: '수행평가 설계', desc: '성취기준, 채점기준 AI 생성' },
  files:   { name: '과제물 관리',   desc: '개별·일괄·스캔 업로드, 학생 제출' },
  grading: { name: '수행평가 채점', desc: 'AI 채점, 점수 확정, 피드백 공개' },
  record:  { name: '생기부',        desc: '세특·창체·행특 초안과 다듬기' },
  coeval:  { name: '공동 평가',     desc: '같은 학교 선생님과 수업 공유, 댓글로 함께 검토' },
  school:  { name: '학교 설정',     desc: '학생 계정, 선생님 인증, 이용권, 소속 변경' },
  account: { name: '계정·이용권',   desc: '크레딧, 이용권, 학교 도입, 소속 변경' },
};

// 영상 → AI 채점 가이드 장. 영상 항목에 guide 가 있으면 그 장, 없으면 묶음 기본값(GUIDE_BY_CAT)
window.GUIDE_CH = {
  'index.html': 'AI 채점은 어떻게 동작하나요?',
  'ch1.html': 'AI는 이렇게 채점해요', 'ch2.html': '채점기준은 이렇게 써요', 'ch3.html': '과제물은 이렇게 준비해요',
  'ch4.html': '이런 답안까지 채점돼요', 'ch5.html': '결과가 다를 땐 이렇게 해요', 'ch6.html': '자주 묻는 질문',
  'examples.html': '과목별 채점 예시', 'contest.html#tips': '선생님들이 찾은 채점기준 꿀팁'
};
window.GUIDE_BY_CAT = { design: 'ch2.html', files: 'ch3.html', grading: 'ch5.html' };
// 시작하기 = 기능 탭 영상을 한 학기 핵심 순서로 이은 재생목록. 영상은 한 벌만 둔다.
// S0 → 이론 R0·R1·R2(영상 끝 말이 다음 편을 가리킴) → 올리기 C3 → 채점 D2 → 공개 D3 → 세특 E0. 학생·수업 준비는 재생목록 아래 한 줄로 안내
window.START = ['S0', 'R0', 'R1', 'R2', 'C3', 'D2', 'D3', 'E0'];
// 예전 시작하기 전용 영상 주소 → 짝 영상(FAQ·글 링크가 깨지지 않게)
window.ALIAS = { S1: 'A1', S2: 'A8', S3: 'B2', S4: 'B1', S5: 'D2', D5: 'D3', S6: 'E0' };

window.VIDEOS = [
  // 시작하기
  { id: 'S0', cat: 'start', art: 'intro', guide: 'index.html', title: '클리포는 어떤 서비스인가요?', dur: '2:42', yt: null,
    mp4: 'video/s0.mp4?v=2', poster: 'video/s0_poster.jpg?v=2', screen: '전체', isNew: false,
    summary: '서·논술형 채점부터 생기부 기록까지, 선생님의 한 학기를 클리포로 어떻게 보내는지 2분 40초로 봐요. AI가 점수와 기록을 정하지 않아요. 제안을 읽고 결정하는 건 언제나 선생님이에요.' },

  // 수업·참여 학생 — 수업 단위. 학생 '계정'(등록·비밀번호)은 학교 설정 탭
  { id: 'A8', cat: 'class', art: 'cat_class', title: '수업 만들고 수정·보관·삭제하기', dur: '1:20', yt: null,
    mp4: 'video/a8.mp4?v=10', poster: 'video/a8_poster.jpg?v=7', screen: '홈 · 내 수업', isNew: false,
    summary: '홈의 수업 만들기에서 학기·학년, 과목, 수업명을 정하고 학생 등록 방식을 골라요. 학급 단위로 학급을 고르면 그 학급 학생이 함께 들어가고, 이동수업반은 학생 단위로 두고 반 이름을 적어요. 학생을 등록하기 전에도 수업을 먼저 만들 수 있어요. 만든 수업은 카드 메뉴에서 고치고, 다 쓴 수업은 보관해요. 삭제한 수업은 복구할 수 없어요.' },
  { id: 'A9', cat: 'class', art: 'people_plus', title: '참여 학생 더하고 빼기', dur: '1:08', yt: null,
    mp4: 'video/a9.mp4?v=9', poster: 'video/a9_poster.jpg?v=6', screen: '수업 홈 · 참여 학생 관리 · 참여 학생 추가 / 제외', isNew: false,
    summary: '수업 홈의 참여 학생 옆 관리를 누르면 학급마다 들어온 학생 수가 보여요. 참여 학생 추가 / 제외에서 왼쪽 학생을 체크해 추가하고, 제외하면 그 학생이 이 수업에서 낸 과제와 평가 기록이 모두 지워지고 되돌릴 수 없으니, 먼저 살핀 뒤 오른쪽에서 체크해 제외하고 저장해요. 이동수업반은 반마다 따로 고치고, 목록에 없는 학생은 학교 설정에서 먼저 등록해요.' },
  { id: 'A11', cat: 'class', art: 'person_in', since: '2026-11-17', title: '전학생 등록하고 수업에 추가하기', dur: '1:06', yt: null,
    mp4: 'video/a11.mp4?v=3', poster: 'video/a11_poster.jpg?v=2', screen: '학교 설정 · 학생 / 수업 홈 · 전학생 안내', isNew: false,
    summary: '학교 설정에서 학생을 등록할 때 전학생이에요를 체크하면 같은 학년 수업 홈에 안내가 떠요. 확인하기를 눌러 참여 학생으로 추가하고, 이동수업반은 학생마다 넣을 반을 골라요. 추가하지 않을 수업은 다시 보지 않기를 눌러요. 잘못 체크했다면 정보 수정에서 해제해요.' },
  { id: 'A6', cat: 'class', art: 'phone', title: '참여 학생에게 로그인 방법 안내하기', dur: '1:17', yt: null,
    mp4: 'video/a6.mp4?v=8', poster: 'video/a6_poster.jpg?v=4', screen: '학생 로그인 화면 · 학교 설정 · 학생', isNew: false,
    summary: '학생은 가입하지 않아요. clipo.ai의 학생 로그인에서 학년도와 학교를 고르고, 아이디(학번)와 초기 비밀번호(이름을 영문 자판으로 친 글자)로 들어와요. 학생이 비밀번호를 잊으면 학교 설정의 학생에서 한 명씩 또는 학급을 통째로 골라 바꿔 줄 수 있어요. 학생 매뉴얼을 받아 나눠 주면 안내가 쉬워요. 학생은 첫 로그인 뒤 안내에 따라 새 비밀번호로 바꿔요.' },

  // 수행평가 설계 — 순서 = 제품 `수행평가 만들기` 메뉴(새로 만들기 · 복사해서 만들기 · 평가계획에서 가져오기) → 채점기준 AI → 원칙 → 직접 쓰는 과제
  // B1 = 새로 만들기 한 편에 성취기준 고르기(고르면 상·중·하 자동, 직접 고칠 수 있음) · 채점기준 직접 추가 · 미제출·미응시 처리까지(옛 B3·B7 합침)
  // 이론 묶음 R0 → R1 → R2. R0는 설계 탭 맨 앞. next = 영상 끝 '다음 영상 보기'가 묶음을 건너 잇는 곳
  { id: 'R0', cat: 'design', art: 'compass', guide: 'ch1.html', next: 'R1', title: '수행평가, AI와 함께 제대로 하는 법', dur: '2:22', yt: null,
    mp4: 'video/r0.mp4?v=8', poster: 'video/r0_poster.jpg?v=3', screen: '연수 자료 · 수행평가의 원칙', isNew: false,
    summary: '서·논술형 수행평가가 왜 필요하고 왜 늘리기 어려운지, AI와 함께 어떤 원칙으로 풀지 짚어요. 클리포는 답안을 읽고 피드백 초안을 만들고, 기준과 점수는 선생님이 정해요.' },
  { id: 'B1', cat: 'design', art: 'target', title: '수행평가 새로 만들기', dur: '1:18', yt: null,
    mp4: 'video/b1.mp4?v=7', poster: 'video/b1_poster.jpg?v=5', screen: '수행평가 설계', isNew: false,
    summary: '수행평가 만들기 › 새로 만들기를 골라 이름과 공개 여부를 정해요. 성취기준을 검색해 고르면 성취수준이 함께 들어오고, 채점기준은 직접 추가로 채점요소와 급간마다 점수·기준을 적어요. 점수 산출 방법, 미제출·미응시 점수, 과제물 받는 방법을 정해 설계를 저장해요.' },
  // B6 = 복사는 평가계획 쪽(평가계획 만들기 → 복사해서 만들기, 다른 선생님의 평가계획) → 수행평가 설계에서 평가계획에서 가져오기
  { id: 'B6', cat: 'design', art: 'book_tags', title: '다른 선생님 평가계획 복사해서 쓰기', dur: '1:20', yt: null,
    mp4: 'video/b6.mp4?v=8', poster: 'video/b6_poster.jpg?v=5', screen: '평가계획 · 수행평가 설계', isNew: false,
    summary: '평가계획 메뉴의 평가계획 만들기 › 복사해서 만들기에서 다른 선생님의 평가계획을 찾아 복사 생성해요. 내용이 채워진 채 열리면 우리 반에 맞게 고쳐 저장하고, 수업의 수행평가 설계에서 평가계획에서 가져오기로 불러와요. 수업에서 바로 수행평가 만들기 › 복사해서 만들기로 다른 선생님의 수행평가를 가져올 수도 있어요.' },
  { id: 'P1', cat: 'design', art: 'clipboard', title: '평가계획에서 가져와 만들기', dur: '1:08', yt: null,
    mp4: 'video/p1.mp4?v=7', poster: 'video/p1_poster.jpg?v=5', screen: '평가계획 · 수행평가 설계', isNew: false,
    summary: '평가계획 메뉴에서 성취기준과 채점기준을 담은 평가계획을 만들어 두면, 수업마다 수행평가 만들기 › 평가계획에서 가져오기로 불러와 시작할 수 있어요. 수업에서 만든 설계를 평가계획으로 내보낼 수도 있어요.' },
  // B2 = 채점기준 AI 생성 창의 방법들(한두 문장 · 활동지 올리기 · 쓰던 채점기준표 사진)을 한 편에(옛 B4·B8 합침)
  { id: 'B2', cat: 'design', art: 'tags', guide: 'ch2.html', title: '채점기준 AI로 만들기: 문장·활동지·사진', dur: '1:10', yt: null,
    mp4: 'video/b2.mp4?v=8', poster: 'video/b2_poster.jpg?v=5', screen: '수행평가 설계', isNew: false,
    summary: '채점기준 AI 생성 창에서 한두 문장으로 적거나, 활동지·채점기준표 사진을 올리거나, 채점요소와 급간 수만 정해 초안을 받아요. 받은 기준 가운데 쓸 것만 골라 담고, 선생님 기준으로 고쳐 써요.' },
  // 원칙 영상(2~3분) — AI 채점 가이드 2장 기반, 시연 계정 실제 화면. 영상 소스 clipo_promo_video `Learn-Rubric` (09-23 첫 게시, 내용은 다듬는 중)
  { id: 'R1', cat: 'design', art: 'compass', guide: 'contest.html#tips', next: 'R2', title: '채점기준 잘 쓰는 법', dur: '4:26', yt: null,
    mp4: 'video/rubric.mp4?v=18', poster: 'video/rubric_poster.jpg?v=10', screen: '수행평가 설계', isNew: false,
    summary: '초4 사회·고1 미술·고1 영어·중2 역사·중2 수학 선생님이 채점기준을 어떻게 고쳤고, 그랬더니 AI 채점이 어떻게 달라졌는지 봐요. 어디를 볼지, 어떻게 가를지, 만점을 어디까지 둘지 세 가지로 정리해요.' },
  // B5 = 직접 쓰는 과제 한 편에 다문항(09-22) + 작성 과정 기록을 함께
  { id: 'B5', cat: 'design', art: 'writing_log', since: '2026-09-22', title: '학생이 클리포에 직접 쓰는 과제 만들기', dur: '1:13', yt: null,
    mp4: 'video/b5.mp4?v=7', poster: 'video/b5_poster.jpg?v=5', screen: '수행평가 설계 · 과제물 관리', isNew: false,
    summary: '학생 직접 입력 또는 제출을 고르고 클리포에서 직접 작성으로 문항을 여러 개 낼 수 있어요. 문항마다 권장 글자 수, 붙여넣기 막기, 파일 제출, 학급별 제출 기간을 정해요. 제출 뒤에는 과제물 관리에서 작성 과정 기록을 답안을 이해하는 참고 정보로 볼 수 있어요.' },

  // 과제물 관리
  // 순서 = 올리는 방법(스캔 PDF · 여러 파일 · 한 명) → 학생 제출 보기 → 학생 화면 → 원칙. 과제물 인식(OCR) 확인은 채점 탭 D6
  { id: 'C3', cat: 'files', art: 'scanner', guide: 'ch4.html', title: '반 전체 스캔 PDF 학생별로 나눠 올리기', dur: '1:24', yt: null,
    mp4: 'video/c3.mp4?v=9', poster: 'video/c3_poster.jpg?v=7', screen: '과제물 관리', isNew: false,
    summary: '학급 일괄 업로드는 평가 설계에서 선생님 직접 일괄 업로드를 고른 과제에서 보이고, 그 반 과제물을 새로 등록해요. 이미 제출된 과제물이 있으면 그 반의 과제물과 채점 결과가 모두 지워지니, 일부 학생만 바꿀 땐 학생 줄에서 따로 올려요. 반 전체를 스캔한 PDF 한 개를 올리면 학생별로 나눠져요. 과제가 시작되는 쪽과 학생 한 명당 장수를 적고, 미리 보며 페이지 수와 미제출을 고친 뒤 올려요. 올린 뒤에는 수행평가 채점에서 AI 채점을 실행해요.' },
  { id: 'C2', cat: 'files', art: 'upload_many', since: '2026-08-06', title: '여러 학생 파일 한 번에 올리기', dur: '1:03', yt: null,
    mp4: 'video/c2.mp4?v=9', poster: 'video/c2_poster.jpg?v=5', screen: '과제물 관리', isNew: false,
    summary: '학급 일괄 업로드는 평가 설계에서 선생님 직접 일괄 업로드를 고른 과제에서 보이고, 그 반 과제물을 새로 등록해요. 이미 제출된 과제물이 있으면 그 반의 과제물과 채점 결과가 모두 지워지니, 일부 학생만 바꿀 땐 학생 줄에서 따로 올려요. 학생별로 나뉜 과제물 파일을 한 번에 고르면, 파일 이름의 학생 이름으로 학생과 짝지어져요. 목록을 펼쳐 짝이 맞는지 확인하고, 짝을 못 찾은 파일은 「확인 필요」에서 학생을 직접 고르거나 등록 안 함을 골라요. 등록한 뒤, 수행평가 채점에서 AI 채점을 실행해요.' },
  { id: 'C1', cat: 'files', art: 'upload_one', title: '학생 한 명 과제물 따로 올리거나 바꾸기', dur: '1:03', yt: null,
    mp4: 'video/c1.mp4?v=9', poster: 'video/c1_poster.jpg?v=5', screen: '과제물 관리', isNew: false,
    summary: '과제 제출 현황 맨 오른쪽 과제물 관리에서 미제출 학생은 업로드, 이미 낸 학생은 변경/삭제로 그 학생의 파일만 올리거나 바꿔요. 몇 명만 바꿀 때 학급 일괄 업로드를 다시 쓰면 기존 과제와 채점 결과가 모두 지워져요. 바꾼 학생은 수행평가 채점에서 다시 채점해요.' },
  { id: 'C4', cat: 'files', art: 'send', title: '학생 작성 과정 기록 보기', dur: '0:49', yt: null,
    mp4: 'video/c4.mp4?v=6', poster: 'video/c4_poster.jpg?v=4', screen: '과제물 관리', isNew: false,
    summary: '학생이 클리포에서 직접 쓴 과제는 과제 제출 현황에서 글자 수와 작성 기록을 볼 수 있어요. 글자 수가 늘어난 흐름, 다른 화면을 본 횟수와 작성 화면을 벗어난 시간이 그래프로 나와요. 부정행위를 판단하는 기록이 아니라 평가와 상담의 참고자료예요.' },
  { id: 'C6', cat: 'files', art: 'phone_up', title: '학생 제출 화면 살펴보기', dur: '0:52', yt: null,
    mp4: 'video/c6.mp4?v=6', poster: 'video/c6_poster.jpg?v=4', screen: '학생 화면', isNew: false,
    summary: '학생은 과제 목록에서 제출하기를 눌러 안내를 확인하고, 과제 안내와 문항을 읽고 답을 써요. 다 쓰면 과제 제출을 누르고, 마감 전이라면 고쳐서 다시 낼 수 있어요.' },
  { id: 'R2', cat: 'files', art: 'compass', guide: 'ch3.html', next: 'C3', title: 'AI가 잘 읽는 과제물 준비하기', dur: '1:42', yt: null,
    mp4: 'video/prepare.mp4?v=10', poster: 'video/prepare_poster.jpg?v=5', screen: '과제물 관리', isNew: false,
    summary: '종이 과제물은 AI가 글씨를 먼저 읽어요. 활동지를 만들 때, 학생이 쓸 때, 걷어서 올릴 때, 잘못 읽히기 쉬운 것과 대신 할 것을 봐요.' },

  // 수행평가 채점
  // 순서 = 채점 전 확인 → 점수 매기기(근거·고치기·재실행·확정) → 피드백·공개
  { id: 'D1', cat: 'grading', art: 'magnifier', guide: 'ch4.html', title: 'AI로 채점할 수 있는 답안', dur: '1:15', yt: null,
    mp4: 'video/d1.mp4?v=9', poster: 'video/d1_poster.jpg?v=4', screen: '수행평가 채점', isNew: false,
    summary: '줄글·수식·표·그림 답안은 채점돼요. 직접 그린 그래프나 개수 세기는 결과를 한 번 확인하고, 지도 위 표기는 아직 어려워요.' },
  { id: 'D2', cat: 'grading', art: 'bubble_score', guide: 'ch5.html', title: 'AI 채점 결과 보고 점수 확정하기', dur: '1:52', yt: null,
    mp4: 'video/d2.mp4?v=10', poster: 'video/d2_poster.jpg?v=5', screen: '수행평가 채점', isNew: false,
    summary: '학급 채점 현황 1단계에서 AI 채점을 돌리면 학생마다 AI 점수와 근거가 나와요. 상세 보기에서 「채점 근거 한 눈에 보기」로 답안의 강점과 약한 요소를 먼저 훑고, 근거를 읽어 점수를 직접 고른 뒤 2단계에서 한 번에 확정해요. 1단계에서 다시 채점하면 AI 크레딧이 다시 쓰이고 AI 피드백은 새로 만들어지며, 선생님이 정해 둔 점수는 그대로 남아요.' },
  { id: 'D6', cat: 'grading', art: 'scan_text', since: '2026-11-17', title: '인식 결과 확인하고 다시 채점하기', dur: '1:26', yt: null,
    mp4: 'video/d6.mp4?v=5', poster: 'video/d6_poster.jpg?v=3', screen: '수행평가 채점 · 학생 상세 · 인식 결과', isNew: false,
    summary: '점수가 생각과 다르면 인식 결과 탭에서 AI가 읽은 답을 먼저 살펴봐요. 확인 필요가 붙은 문항부터 원본과 맞춰 보고, 잘못 읽힌 곳은 결과 수정에서 바로잡아 다시 채점해요. 읽은 답이 맞으면 다시 채점에서 점수 수준을 조정해요.' },
  { id: 'D12', cat: 'grading', art: 'magnifier', since: '2026-12-07', title: '채점 근거, 답안에서 바로 찾기', dur: '0:53', yt: null,
    mp4: 'video/d12.mp4?v=2', poster: 'video/d12_poster.jpg?v=1', screen: '수행평가 채점 · 학생 상세 · 인식 결과', isNew: true,
    summary: '학생 상세의 인식 결과 탭에서 AI가 채점 근거로 본 답안 부분에 점선과 번호가 보여요. 채점 근거를 누르면 답안의 그 부분이 칠해지고, 다시 누르면 다음 곳으로 넘어가요. 답안의 점선을 누르면 그 채점요소의 근거로 이동해요. 근거와 답안을 맞춰 보고 점수를 정해요.' },
  { id: 'D9', cat: 'grading', art: 'export', title: '채점 결과 엑셀로 받기', dur: '0:54', yt: null,
    mp4: 'video/d9.mp4?v=2', poster: 'video/d9_poster.jpg?v=1', screen: '수행평가 채점 · 학급 채점 현황', isNew: true,
    summary: '채점 목록의 결과 확인에서 학급 점수 분포를 먼저 보고, 학급 채점 현황의 채점 결과 다운로드로 엑셀을 받아요. 학생마다 총점과 채점요소 점수, 선생님 작성 피드백이 들어 있어요. 선생님이 점수를 정해 저장한 학생만 점수가 채워져요.' },
  { id: 'D11', cat: 'grading', art: 'lock', title: '수행평가 마감하고 다시 열기', dur: '1:00', yt: null,
    mp4: 'video/d11.mp4?v=3', poster: 'video/d11_poster.jpg?v=2', screen: '수행평가 채점', isNew: true,
    summary: '한 명이라도 채점했으면 채점 목록에서 마감할 수 있어요. 마감하면 학생에게 점수와 피드백도 같이 공개돼요(확인창에는 이 말이 없어요). 마감한 수행평가로 세특 초안을 만들 수 있어요. 마감 중에는 과제물 저장, 다시 채점, 점수 고치기가 잠겨요. 늦게 낸 답안이 생기면 마감 취소로 다시 열어(확인창 없이 바로 되고, 결과 공개도 같이 꺼져요) 올리고 채점한 뒤 다시 마감해요.' },
  { id: 'D3', cat: 'grading', art: 'bubble_pen', title: '피드백 다듬고 학생에게 공개하기', dur: '1:35', yt: null,
    mp4: 'video/d3.mp4?v=8', poster: 'video/d3_poster.jpg?v=4', screen: '수행평가 채점', isNew: false,
    summary: 'AI 피드백 초안을 선생님 피드백 칸으로 옮겨 다듬어요. 결과 공개에서 클리포로 볼지 PDF로 받을지 정하고, 공개할 학생과 항목 · 기간을 골라 미리보기로 확인한 뒤 저장해요.' },

  // 생기부 — 순서 = 수업 세특 → 다듬기 → 간편 생성기 → 창체 → 행특. 초등 교과학습발달상황(E6)은 뺌, NEIS 글자 수(E5)는 E0·E1 안에서
  { id: 'E0', cat: 'record', art: 'notebook', title: '채점 결과로 세특 초안 만들기', dur: '1:46', yt: null,
    mp4: 'video/e0.mp4?v=8', poster: 'video/e0_poster.jpg?v=4', screen: '수행평가 채점 · 세부능력 및 특기사항 지원', isNew: false,
    summary: '세특 탭의 채점 결과 기반 카드에서 시작해요. 수행평가를 마감하고 생성 옵션에서 수행평가 · 학생을 고른 뒤 분량을 Byte로 적고, 수행 수준과 요청사항을 정하면 학생마다 다른 초안이 나와요. 기록 근거를 보며 선생님 칸에서 고쳐 저장하고, 학생마다 설정을 바꿔 다시 생성할 수 있어요.' },
  { id: 'E1', cat: 'record', art: 'compass', since: '2026-07-22', title: '세특 초안 다듬기', dur: '0:54', yt: null,
    mp4: 'video/e1.mp4?v=8', poster: 'video/e1_poster.jpg?v=4', screen: '세부능력 및 특기사항 지원 · 세특 간편 생성기', isNew: false,
    summary: '세특 표 아래 AI 기록 다듬기에서 학생을 여러 명 고르고 바꿀 방향을 한 줄 적으면 다듬은 기록이 새로 생겨요. 화살표로 다듬기 전 기록과 견줘 고르고, 가져와 고쳐 저장해요.' },
  { id: 'E2', cat: 'record', art: 'book_tags', title: '채점 없이 세특 만들기 (간편 생성기)', dur: '1:21', yt: null,
    mp4: 'video/e2.mp4?v=7', poster: 'video/e2_poster.jpg?v=4', screen: '세특 간편 생성기', isNew: false,
    summary: '채점한 과제물이 없어도 그룹을 만들고 과목·성취기준을 골라요. 학생마다 자기평가서를 올려 활동을 뽑거나 키워드와 활동 한 문장을 적으면 초안이 나와요. 다듬어 저장하고 엑셀로 내려받아요.' },
  { id: 'E3', cat: 'record', art: 'clipboard', since: '2026-11-10', title: '활동지·설문 올려 창체 초안 만들기', dur: '2:01', yt: null,
    mp4: 'video/e3.mp4?v=8', poster: 'video/e3_poster.jpg?v=4', screen: '창의적 체험활동', isNew: false,
    summary: '활동을 만들 때 한 학급 전체를 넣거나 여러 학급에서 학생을 골라요. 학생마다 낸 활동지·설문을 한 번에 올리면 AI가 한꺼번에 분석해 기록할 활동을 추천하고, 고른 활동으로 초안을 만들어 엑셀로 내려받아요.' },
  { id: 'E4', cat: 'record', art: 'quote', title: '키워드와 일화로 행특 초안 만들기', dur: '1:23', yt: null,
    mp4: 'video/e4.mp4?v=9', poster: 'video/e4_poster.jpg?v=5', screen: '행동특성 및 종합기록 지원', isNew: false,
    summary: '학생 그룹을 만들고 학생마다 키워드와 일화를 남겨요. 바로 적거나 엑셀로 한 번에 올릴 수 있어요. 학생을 골라 초안을 받고, 가져와 선생님 말로 고쳐 저장한 뒤 엑셀로 내려받아요.' },
  { id: 'E5', cat: 'record', art: 'checklist', title: '수업 중 관찰 기록 남기기', dur: '1:06', yt: null,
    mp4: 'video/e5.mp4?v=3', poster: 'video/e5_poster.jpg?v=1', screen: '수업 홈 · 관찰 기록', isNew: true,
    summary: '수업 홈의 관찰 기록에서 학생을 고르고 키워드를 누르거나 본 모습을 한 줄로 적어 등록해요. 상세 보기에서 키워드를 바꾸고, 잘못 남긴 기록을 지우고, 엑셀로 받아요. 남긴 관찰 기록은 세특 초안을 만들 때 기록 근거로 함께 쓰여요.' },

  // 학교 설정 — 제품 메뉴 [학교 설정](학생 · 선생님 · 학교 이용권 · 공유 크레딧). 목록은 다음 차례에 정의
  // 학교 설정 — 화면 탭 순서(학생 → 선생님 → 학교 이용권 → 공유 크레딧) + 소속 변경
  { id: 'D7', cat: 'coeval', art: 'quote', since: '2026-10-01', title: '공동 평가로 동료 선생님과 함께 검토하기', dur: '1:47', yt: null,
    mp4: 'video/d7.mp4?v=6', poster: 'video/d7_poster.jpg?v=2', screen: '공동 평가', isNew: false,
    summary: '내 수업을 같은 학교 선생님에게 공유하면, 그 선생님은 홈에서 공유 받은 수업 보기를 켜고 설계·채점·세특 화면을 보며 댓글로 의견을 남겨요. 점수와 기록은 수업을 맡은 선생님만 고쳐요. 공동 평가는 지금 Beta예요.' },

  { id: 'A1', cat: 'school', art: 'sheet', title: '학생 계정 만들기 (한 명씩·엑셀로)', dur: '0:54', yt: null,
    mp4: 'video/a1.mp4?v=8', poster: 'video/a1_poster.jpg?v=5', screen: '학교 설정 · 학생', isNew: false,
    summary: '학교 설정의 학생에서 한 명씩(개별 생성) 또는 엑셀 양식으로 학생 계정을 만들어요. 아이디는 학년·반·번호로 만들어지고, 초기 비밀번호는 학생에게 따로 알려 줘요. 등록한 학생은 수업을 만들 때 학급으로 불러와요.' },
  { id: 'A2', cat: 'school', art: 'lock', title: '학생 비밀번호 바꾸고 정보 고치기', dur: '0:54', yt: null,
    mp4: 'video/a2.mp4?v=7', poster: 'video/a2_poster.jpg?v=4', screen: '학교 설정 · 학생', isNew: false,
    summary: '학생을 체크하고 비밀번호 변경에서 새 비밀번호를 넣어요. 학급 전체를 한 번에 바꿀 수도 있어요. 반·번호·이름은 정보 수정에서 고치고, 계정을 삭제하면 다른 선생님이 남긴 평가 기록까지 지워지고 되돌릴 수 없으니, 대표교사가 평가한 선생님의 동의를 받은 뒤에 해요.' },
  { id: 'A5', cat: 'school', art: 'stamp', title: '선생님 인증 승인하고 권한 바꾸기', dur: '0:51', yt: null,
    mp4: 'video/a5.mp4?v=6', poster: 'video/a5_poster.jpg?v=4', screen: '학교 설정 · 선생님', isNew: false,
    summary: '대표교사가 선생님 탭의 인증 대기에서 새 선생님을 승인하거나 거절하고, 권한 변경에서 대표교사·일반교사를 바꿔요. 대표교사는 여러 명 둘 수 있고, 대표교사와 연락이 닿지 않으면 고객센터 1:1 문의로 알려 주시면 돼요.' },
  { id: 'A10', cat: 'school', art: 'coins', title: '학교 이용권·공유 크레딧 관리하기', dur: '0:50', yt: null,
    mp4: 'video/a10.mp4?v=6', poster: 'video/a10_poster.jpg?v=4', screen: '학교 설정 · 학교 이용권 관리', isNew: false,
    summary: '대표교사가 학교 이용권 관리에서 빈 자리의 사용자 등록으로 쓸 선생님을 등록해요. 사용자 변경이나 공석은 고객센터로 문의하고, 추가 충전 크레딧은 공유 크레딧 관리에서 선생님께 나눠 줘요.' },
  { id: 'F4', cat: 'school', art: 'swap_school', title: '학교 옮길 때 소속 바꾸기', dur: '0:56', yt: null,
    mp4: 'video/f4.mp4?v=7', poster: 'video/f4_poster.jpg?v=4', screen: '내 정보', isNew: false,
    summary: '내 정보의 소속 변경을 누르면 지워지는 수업·생기부 기록과 학교 이용권 종료를 확인하는 화면이 나와요. 필요한 자료는 진행 전에 학급 단위로 내려받고, 바꾼 뒤 새 학교로 교사 인증을 요청해요.' },

  // 계정·이용권
  // 계정·이용권 — 3편
  { id: 'F1', cat: 'account', art: 'coins', title: 'AI 크레딧 알아보기', dur: '0:55', yt: null,
    mp4: 'video/f1.mp4?v=7', poster: 'video/f1_poster.jpg?v=2', screen: '이용권 관리', isNew: false,
    summary: 'AI를 실행하면 학생 한 명에 크레딧 1개가 쓰여요. 데일리 크레딧부터 먼저 쓰이고, 다 쓰면 추가 크레딧에서 이어서 써요. 가입 후 6개월은 매일 50개, 그 뒤에도 매일 10개가 무료로 들어와요.' },
  { id: 'F2', cat: 'account', art: 'ticket', title: '이용권 사고 쿠폰 등록하기', dur: '0:55', yt: null,
    mp4: 'video/f2.mp4?v=7', poster: 'video/f2_poster.jpg?v=2', screen: '요금제 알아보기 · 이용권 관리', isNew: false,
    summary: '요금제 알아보기의 개인 탭에서 이용권을 고르고 이용 기간과 금액을 확인해 결제해요. 쿠폰과 구매 내역은 이용권 관리에서 봐요. 구매 취소는 결제일로부터 7일 안에, 영수증 같은 서류는 고객센터 1:1 문의로 요청해요.' },
  { id: 'F3', cat: 'account', art: 'building', title: '학교 단체로 도입하기', dur: '0:57', yt: null,
    mp4: 'video/f3.mp4?v=6', poster: 'video/f3_poster.jpg?v=2', screen: '요금제 알아보기 · 학교 도입', isNew: false,
    summary: '같은 학교 5명 이상이 함께 사면 인원에 따라 최대 30%까지 할인되고 학교 공유 크레딧도 받아요. 예상 견적 계산으로 금액을 미리 보고, 학교장터로 사거나 도입 문의를 남겨요. 학운위 심의 서류 양식도 받을 수 있어요.' },
];
