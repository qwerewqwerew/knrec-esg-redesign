// 모바일 내비게이션 토글
document.addEventListener('DOMContentLoaded', function () {
  var btn = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.gnb');
  if (!btn || !nav) return;
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // 문의 양식: 실제 접수 서버가 없는 시안이므로 안내 문구만 표시
  var form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var box = document.querySelector('#form-result');
      box.hidden = false;
      box.textContent = '입력한 내용이 확인되었습니다. 이 화면은 리디자인 시안이라 실제 접수는 이루어지지 않습니다.';
      box.focus();
    });
  }
});
