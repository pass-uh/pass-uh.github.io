document.querySelectorAll('.photo-collage').forEach(function (collage) {
  var cards = collage.querySelectorAll('.photo-collage-card');
  var stage = collage.querySelector('.photo-collage-stage');
  var controls = collage.querySelector('.photo-collage-controls');
  var previous = collage.querySelector('.photo-collage-previous');
  var next = collage.querySelector('.photo-collage-next');
  var status = collage.querySelector('.photo-collage-status');
  var pageSize = 4;
  var page = 0;

  function showPage() {
    var start = page * pageSize;
    var end = Math.min(start + pageSize, cards.length);

    cards.forEach(function (card, index) {
      card.hidden = index < start || index >= end;
      card.classList.remove('is-active');
      card.setAttribute('aria-pressed', 'false');
    });

    previous.disabled = page === 0;
    next.disabled = end === cards.length;
    status.textContent = (start + 1) + '\u2013' + end + ' of ' + cards.length;
  }

  cards.forEach(function (card) {
    card.addEventListener('click', function () {
      var wasActive = card.getAttribute('aria-pressed') === 'true';

      cards.forEach(function (otherCard) {
        otherCard.classList.remove('is-active');
        otherCard.setAttribute('aria-pressed', 'false');
      });

      if (!wasActive) {
        card.classList.add('is-active');
        card.setAttribute('aria-pressed', 'true');
      }
    });
  });

  previous.addEventListener('click', function () {
    if (page > 0) {
      page -= 1;
      showPage();
    }
  });

  next.addEventListener('click', function () {
    if ((page + 1) * pageSize < cards.length) {
      page += 1;
      showPage();
    }
  });

  showPage();
  stage.classList.add('is-ready');
  controls.hidden = cards.length <= pageSize;
});