// Points the publisher's links that open a questionnaire of this guide in the NLM form viewer at the
// guide's own forms page instead. The script tag gives the guide's canonical in data-canonical and the
// link text in data-label.
(function () {
  var script = document.currentScript;
  var label = script.getAttribute('data-label');
  var canonical = script.getAttribute('data-canonical') || '';
  var prefix = 'qCanonical=' + encodeURIComponent(canonical + '/Questionnaire/');
  var plain = 'qCanonical=' + canonical + '/Questionnaire/';
  document.addEventListener('DOMContentLoaded', function () {
    if (!canonical) return;
    document.querySelectorAll('a[href*="lhcformviewer"]').forEach(function (a) {
      var href = a.getAttribute('href');
      var at = href.indexOf(plain) >= 0 ? href.indexOf(plain) + plain.length
        : href.indexOf(prefix) >= 0 ? href.indexOf(prefix) + prefix.length : -1;
      if (at < 0) return;
      var m = /^[A-Za-z0-9.\-]{1,64}/.exec(href.substring(at));
      if (!m) return;
      a.href = 'forms.html#' + m[0];
      if (label) a.textContent = label;
    });
  });
})();
