// Живая Пилюлька: глаза за курсором, прыжок и фразы по нажатию, демо Live Activity.
(function () {
  var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var still = function () { return motion.matches; };

  // Глаза следят за курсором.
  var pupils = document.querySelectorAll('.pupils');
  document.addEventListener('mousemove', function (e) {
    if (still()) return;
    var x = Math.round((e.clientX / window.innerWidth - 0.5) * 10);
    var y = Math.round((e.clientY / window.innerHeight - 0.5) * 8);
    pupils.forEach(function (g) { g.style.transform = 'translate(' + x + 'px,' + y + 'px)'; });
  });

  function mood(root, happy) {
    root.querySelectorAll('.m-happy').forEach(function (g) { g.style.display = happy ? '' : 'none'; });
    root.querySelectorAll('.m-normal').forEach(function (g) { g.style.display = happy ? 'none' : ''; });
  }

  function jump(el) {
    el.classList.remove('pl-jump');
    void el.offsetWidth; // перезапуск анимации
    el.classList.add('pl-jump');
  }

  // Пилюлька в шапке.
  var phrases = ['Пора принять таблетку!', 'Я напомню о каждом', 'Щекотно!', 'Окно завтрака открыто', 'Всё принято — горжусь!'];
  var say = 0, petTimer;
  var pet = document.getElementById('pet');
  var phrase = document.getElementById('phrase');
  if (pet) pet.addEventListener('click', function () {
    say = (say + 1) % phrases.length;
    phrase.textContent = phrases[say];
    phrase.classList.remove('pl-pop'); void phrase.offsetWidth; phrase.classList.add('pl-pop');
    jump(pet);
    mood(pet, true);
    clearTimeout(petTimer);
    petTimer = setTimeout(function () { mood(pet, false); }, 700);
  });

  // Демо «Попробуйте сами».
  var demoMascot = document.getElementById('demo-mascot');
  var confetti = document.getElementById('confetti');
  var colors = ['#8E7CF6', '#F6CF4A', '#F07A63', '#6FA8F0', '#7CC56B', '#FFFFFF', '#F2A7C3'];

  function show(state) {
    document.querySelectorAll('[data-state]').forEach(function (el) { el.hidden = el.dataset.state !== state; });
    if (demoMascot) mood(demoMascot, state === 'taken');
    if (confetti) {
      confetti.innerHTML = '';
      if (state === 'taken' && !still()) {
        for (var i = 0; i < 14; i++) {
          var d = document.createElement('span');
          d.className = 'pl-drop';
          d.style.left = ((i * 7.3 + 3) % 96) + '%';
          d.style.animationDelay = ((i * 37) % 10) / 10 + 's';
          d.style.background = colors[i % colors.length];
          confetti.appendChild(d);
        }
      }
    }
    if (state === 'taken' && demoMascot) jump(demoMascot);
  }

  document.querySelectorAll('[data-action]').forEach(function (b) {
    b.addEventListener('click', function () {
      var a = b.dataset.action;
      show(a === 'take' ? 'taken' : a === 'later' ? 'later' : 'idle');
    });
  });
})();
