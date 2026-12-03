/* 박람회 목록 — 박람회 쿠폰 페이지(expo/<slug>/)와 guide.clipo.ai/expo/ 자동 이동이 같이 읽는다.
   새 박람회 = 이 목록에 한 줄 + 같은 이름의 폴더. 손으로 하지 말고 py -3 clipo_blog/tools/new_expo.py (절차 = clipo_expo_coupon/context.md 「새 박람회」)
   slug  : 주소 · 시트 탭 이름(영문 소문자 + 숫자)
   name  : 페이지에 보이는 박람회 이름
   from  : 번호 받기 시작일(박람회 첫날) · until : 받기 마감일(박람회 마지막 날)
   due   : 쿠폰 등록 마감일 = 백오피스 쿠폰 등록 기한과 같게. 이날까지 받은 기기에서 번호를 다시 볼 수 있다 */
window.EXPO_API = 'https://script.google.com/macros/s/AKfycbyKLxC4Vmdupd7p21Y1xkQz2uJiafYGXd3Cl-6nRT-ff2cpjHwz8sDpfanmfUQV8uOStA/exec';  // 번호 배분기 — 모든 박람회 공용, 시트 「박람회 쿠폰 번호」의 탭 = slug
window.EXPOS = [
  { slug: 'gyeongnam2026', name: '2026 경남 에듀테크', from: '2026-12-14', until: '2026-12-15', due: '2026-12-31' },
  { slug: 'test2026', name: '테스트 박람회', from: '2026-12-03', until: '2026-12-08', due: '2026-12-10' },
];
