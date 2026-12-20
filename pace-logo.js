/* PACE 2027 logo — Academy PACE lockup (icon + wordmark) */

var ACADEMY_PACE_LOGO_LIGHT = "/brand/academy-pace-logo.png";
var ACADEMY_PACE_LOGO_DARK = "/brand/academy-pace-logo-dark.png";
var ACADEMY_PACE_ICON = "/brand/academy-pace-icon.png";

function academyPaceLogoHtml(dark) {
  var src = dark ? ACADEMY_PACE_LOGO_DARK : ACADEMY_PACE_LOGO_LIGHT;
  return (
    '<img src="' + src + '" alt="Academy PACE" class="pace-logo-full-img" decoding="async" />'
  );
}

function academyPaceIconHtml() {
  return (
    '<img src="' + ACADEMY_PACE_ICON + '" alt="Academy PACE" class="pace-logo-mark-img" decoding="async" />'
  );
}

window.renderPaceLogo = function (opts) {
  opts = opts || {};
  var cls = "pace-logo" + (opts.compact ? " pace-logo-sm" : "") + (opts.stack ? " pace-logo-stack" : "");
  var href = opts.href != null ? opts.href : "/";
  var target = opts.target ? ' target="' + opts.target + '"' : "";
  var iconOnly = opts.iconOnly === true;
  var dark = opts.dark === true;

  if (iconOnly) {
    return (
      '<a href="' + href + '" class="' + cls + '"' + target + ' aria-label="Academy PACE">' +
      academyPaceIconHtml() +
      "</a>"
    );
  }

  var inner = academyPaceLogoHtml(dark);
  if (opts.stack && opts.elaboration !== false) {
    inner += '<span class="pace-logo-elab">Placement Accelerator for Career Excellence</span>';
  }
  return '<a href="' + href + '" class="' + cls + '"' + target + ' aria-label="Academy PACE">' + inner + "</a>";
};

/** Hero sub-brand: Academy PACE lockup */
window.renderHeroBrandRow = function () {
  return '<div class="hero-brand-highlight">' + academyPaceLogoHtml(false) + "</div>";
};
