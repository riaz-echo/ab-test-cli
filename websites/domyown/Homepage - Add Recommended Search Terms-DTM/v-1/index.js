(() => {
  function poll(condition, callback, persistent = false, timeout = 10000, interval = 25) {
    let stopped = false;
    let timer;
    let left = timeout;
    const check = () => {
      if (stopped) return;
      let value = false;
      try {
        value = condition();
      } catch (e) {
        value = false;
      }
      if (value) {
        stopped = true;
        callback(value);
        return;
      }
      left -= interval;
      if (!persistent && left <= 0) return;
      timer = setTimeout(check, interval);
    };
    check();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }

  function insert(target, position, element, exists) {
    if (!target || exists) return;
    try {
      if (typeof element === "string") target.insertAdjacentHTML(position, element);
      else target.insertAdjacentElement(position, element);
    } catch (e) {
    }
  }

  function listen(target, type, handler, options) {
    const element = typeof target === "string" ? document.querySelector(target) : target;
    if (!element) {
      return () => {};
    }
    element.addEventListener(type, handler, options);
    return () => element.removeEventListener(type, handler, options);
  }

  // info
  var ID = "homepage-add-recommended-search-terms-dtm";
  var VAR = "1";
  function expLog() {}
  const uplyx = window.uplyx || {
    track: (...args) => expLog("uplyx.track (not tracked in a build):", ...args),
    trackRevenue: (...args) => expLog("uplyx.trackRevenue (not tracked in a build):", ...args),
    set: (...args) => expLog("uplyx.set (not tracked in a build):", ...args),
    getVariation: () => null,
  };

  function sharedJS() {
listen(document, 'focusin', function (e) {
  var t = e.target;
  if (t && t.matches && t.matches('#search-input, form[action*="/search"] input[name="w"]')) {
    uplyx.track('search_bar_click');
  }
});
  }
  function mainJS() {
    poll(
      () => document.body,
      () => {
        document.body.classList.add(ID, `${ID}_${VAR}`);
      },
      true
    );
    sharedJS();
const TERMS = [
  { search_term: 'roach', url: 'https://www.domyown.com/search?w=roach&search=' },
  { search_term: 'termidor', url: 'https://www.domyown.com/termidor-sc-p-184.html' },
  { search_term: 'bait station', url: 'https://www.domyown.com/search?w=bait+station&search=' },
  { search_term: 'bifen', url: 'https://www.domyown.com/search?w=bifen&search=' },
  { search_term: 'dimension', url: 'https://www.domyown.com/search?w=dimension&search=' },
  { search_term: 'rodent', url: 'https://www.domyown.com/search?w=rodent&search=' },
];

const SEARCH_FORM = '#form-search, form[action*="/search"]';
const ICON = `<svg class="${ID}-terms__icon" viewBox="0 0 14 14" fill="none" aria-hidden="true" focusable="false"><circle cx="6.42" cy="6.42" r="4.08" stroke="#315CAA" stroke-width="1.46"/><path d="M9.33 9.33l2.34 2.34" stroke="#315CAA" stroke-width="1.46" stroke-linecap="round"/></svg>`;

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function buildRow(terms) {
  const items = terms
    .map((t) => `<li class="${ID}-terms__item"><a class="${ID}-terms__pill" href="${escapeHtml(t.url)}" data-term="${escapeHtml(t.search_term)}">${ICON}<span>${escapeHtml(t.search_term)}</span></a></li>`)
    .join('');
  return `<nav class="${ID}-terms" aria-label="Popular searches"><ul class="${ID}-terms__list">${items}</ul></nav>`;
}

function findAnchor(form) {
  const desktopRow = document.querySelector('#page-header-main');
  if (desktopRow && desktopRow.contains(form)) return desktopRow;
  const vw = document.documentElement.clientWidth;
  let el = form;
  while (el.parentElement && el.parentElement !== document.body && el.offsetWidth < vw - 1) el = el.parentElement;
  return el;
}

function onPillClick(e) {
  if (e.target.closest(`.${ID}-terms__pill`)) uplyx.track('recommended_search_click');
}

function enableDragScroll(list) {
  let startX = 0;
  let startScroll = 0;
  let active = false;
  let dragged = false;
  list.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || list.scrollWidth <= list.clientWidth) return;
    active = true;
    dragged = false;
    startX = e.clientX;
    startScroll = list.scrollLeft;
  });
  list.addEventListener('pointermove', (e) => {
    if (!active) return;
    const dx = e.clientX - startX;
    if (!dragged && Math.abs(dx) > 5) {
      dragged = true;
      list.setPointerCapture(e.pointerId);
      list.classList.add(`${ID}-terms__list--dragging`);
    }
    if (dragged) list.scrollLeft = startScroll - dx;
  });
  const end = () => {
    active = false;
    list.classList.remove(`${ID}-terms__list--dragging`);
  };
  list.addEventListener('pointerup', end);
  list.addEventListener('pointercancel', end);
  list.addEventListener('click', (e) => {
    if (!dragged) return;
    e.preventDefault();
    e.stopPropagation();
    dragged = false;
  }, true);
}

function init(form) {
  try {
    const anchor = findAnchor(form);
    insert(anchor, 'afterend', buildRow(TERMS), document.querySelector(`.${ID}-terms`));
    const row = document.querySelector(`.${ID}-terms`);
    if (row && !row.dataset.bound) {
      row.dataset.bound = '1';
      row.addEventListener('click', onPillClick);
      if (!document.body.matches('#desktop')) enableDragScroll(row.querySelector(`.${ID}-terms__list`));
    }
  } catch (err) {
  }
}

poll(() => document.querySelector(SEARCH_FORM), () => init(document.querySelector(SEARCH_FORM)));
  }
  mainJS();
})();
