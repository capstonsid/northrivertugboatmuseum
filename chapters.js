/* Chapter links for embedded YouTube videos.
   Usage: inside a .video figure, add <ol class="chapters"> with
   <button data-t="SECONDS"> items. The figure's iframe src must include
   enablejsapi=1. Clicking a chapter jumps the player there and plays. */
(function () {
  function send(iframe, func, args) {
    iframe.contentWindow.postMessage(
      JSON.stringify({ event: "command", func: func, args: args || [] }), "*");
  }

  document.querySelectorAll(".video").forEach(function (fig) {
    var iframe = fig.querySelector("iframe");
    var list = fig.querySelector(".chapters");
    if (!iframe || !list) return;

    // Let the player know this page wants to send it commands.
    function hello() {
      iframe.contentWindow.postMessage(JSON.stringify({ event: "listening" }), "*");
    }
    iframe.addEventListener("load", hello);

    list.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-t]");
      if (!btn) return;
      var t = Number(btn.dataset.t);
      hello();
      send(iframe, "seekTo", [t, true]);
      send(iframe, "playVideo");
      list.querySelectorAll("button").forEach(function (b) {
        b.removeAttribute("aria-current");
      });
      btn.setAttribute("aria-current", "true");
      var r = iframe.getBoundingClientRect();
      if (r.top < 0 || r.bottom > window.innerHeight) {
        fig.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
})();
