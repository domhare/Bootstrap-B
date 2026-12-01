// Swaps in real images when the files exist in /images.
// If a file is missing, the built-in CSS version stays on the page.
(function () {
  function tryLoad(src, onOk) {
    var img = new Image();
    img.onload = function () { onOk(img); };
    img.src = src;
  }

  // Avatars: photo replaces the initials
  document.querySelectorAll('.avatar[data-img]').forEach(function (el) {
    tryLoad(el.dataset.img, function () {
      el.style.backgroundImage = 'url("' + el.dataset.img + '")';
      el.classList.add('has-img');
    });
  });

  // Partner logos: image replaces the icon + name
  document.querySelectorAll('.partner[data-img]').forEach(function (el) {
    tryLoad(el.dataset.img, function (img) {
      img.alt = el.dataset.name || 'Partner logo';
      img.className = 'partner-logo';
      el.replaceChildren(img);
    });
  });

  // Phone areas: photo replaces the CSS-drawn phone
  document.querySelectorAll('[data-photo]').forEach(function (el) {
    tryLoad(el.dataset.photo, function (img) {
      img.alt = '';
      img.className = 'phone-photo';
      el.appendChild(img);
      el.classList.add('has-photo');
    });
  });
})();
