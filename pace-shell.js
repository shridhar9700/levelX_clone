/* Shared PACE app shell HTML — NxtWave Academy layout */
window.PACE_SHELL_HTML = function () {
  var logo =
    typeof renderPaceLogo === 'function'
      ? renderPaceLogo({ compact: true, href: '/', dark: true })
      : '<div class="pace-brand">PACE <span>2027</span></div>';
  return (
    '<div class="pace-overlay acad-overlay" id="pace-overlay" aria-hidden="true"></div>' +
    '<aside class="pace-sidebar acad-sidebar" id="pace-sidebar">' +
    '<div class="pace-brand acad-sidebar-brand">' +
    logo +
    '</div>' +
    '<nav class="pace-nav acad-nav" id="pace-nav" aria-label="Main navigation"></nav>' +
    '<div class="pace-sb-footer acad-sidebar-footer">PACE 2027 · Batch 2027 YOG</div></aside>'
  );
};

window.wrapPaceMain = function () {
  var main = document.querySelector('.main');
  if (!main || document.querySelector('.pace-app')) return;
  var app = document.createElement('div');
  app.className = 'pace-app acad-app';
  app.innerHTML = PACE_SHELL_HTML();
  document.body.insertBefore(app, document.body.firstChild);
  app.appendChild(main);
  var bodyWrap = document.createElement('div');
  bodyWrap.className = 'acad-body';
  main.parentElement.insertBefore(bodyWrap, main);
  bodyWrap.appendChild(main);
  main.classList.add('pace-main', 'acad-main');
  var oldSidebar = document.querySelector('.sidebar');
  if (oldSidebar) oldSidebar.remove();
};
