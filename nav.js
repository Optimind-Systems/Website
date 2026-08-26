var toggle = document.getElementById('nav-toggle');
var links  = document.getElementById('nav-links');

toggle.addEventListener('click', function () {
  var open = links.classList.toggle('open');
  toggle.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', open);
});

// Close menu when a link is tapped
links.addEventListener('click', function (e) {
  if (e.target.tagName === 'A') {
    links.classList.remove('open');
    toggle.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
});
