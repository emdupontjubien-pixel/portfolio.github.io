// Before/after sliders
document.querySelectorAll('.compare').forEach(function (box) {
  var input = box.querySelector('input');
  var update = function () { box.style.setProperty('--pos', input.value + '%'); };
  input.addEventListener('input', update);
  update();
});

// Lightbox for stills
(function () {
  var dialog = document.getElementById('lightbox');
  var big = dialog.querySelector('img');
  var imgs = Array.prototype.slice.call(document.querySelectorAll('.stills img'));
  var current = 0;
  function show(i) {
    current = (i + imgs.length) % imgs.length;
    big.src = imgs[current].src;
    big.alt = imgs[current].alt;
  }
  imgs.forEach(function (img, i) {
    img.parentElement.addEventListener('click', function () { show(i); dialog.showModal(); });
  });
  dialog.querySelector('.lb-close').addEventListener('click', function () { dialog.close(); });
  dialog.querySelector('.lb-prev').addEventListener('click', function () { show(current - 1); });
  dialog.querySelector('.lb-next').addEventListener('click', function () { show(current + 1); });
  dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
})();
