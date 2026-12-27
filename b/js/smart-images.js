(function () {
  const exts = ['.jpg', '.jpeg', '.png', '.webp', '.JPG', '.PNG', '.JPEG'];
  const extras = {
    '1': ['campus-bg', 'campus'],
    '2': ['hero', 'desk-hero'],
    '3': ['fan'],
    '4': ['books', 'textbooks'],
    '5': ['desk-gadgets', 'desk'],
    '6': ['sports'],
    '7': ['students'],
    '8': ['yoga-mat', 'yoga'],
    '9': ['storage-box', 'box'],
    '10': ['earbuds']
  };

  function fix(img) {
    if (img.dataset.fixed === '1') return;
    const raw = img.getAttribute('src') || '';
    const file = raw.split('/').pop().replace(/\.[^.]+$/, '');
    if (!file) return;

    const bases = [file, ...(extras[file] || [])];
    const dirs = ['images/', './images/', ''];
    const list = [];

    bases.forEach(b => {
      dirs.forEach(d => {
        exts.forEach(ext => list.push(d + b + ext));
      });
    });

    // 去掉当前已经失败的 src
    const queue = [...new Set(list)].filter(p => p !== raw);
    let idx = 0;

    function next() {
      if (idx >= queue.length) {
        img.dataset.fixed = '1';
        return;
      }
      const path = queue[idx++];
      const test = new Image();
      test.onload = function () {
        img.src = path;
        img.dataset.fixed = '1';
      };
      test.onerror = next;
      test.src = path;
    }

    next();
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('img').forEach(function (img) {
      img.addEventListener('error', function () {
        img.dataset.fixed = '';
        fix(img);
      });
      if (img.complete && img.naturalWidth === 0) fix(img);
    });
  });
})();