(() => {
  // src/popup/popup.ts
  var el = (id) => {
    const node = document.getElementById(id);
    if (!node) throw new Error(`\xC9l\xE9ment manquant : ${id}`);
    return node;
  };
  var STATUS = {
    starting: "D\xE9marrage de l\u2019adhan\u2026",
    playing: "Adhan en cours",
    ended: "Adhan termin\xE9",
    stopped: "Adhan arr\xEAt\xE9",
    "no-sound": "Aucun son d\u2019adhan configur\xE9",
    error: "Lecture impossible"
  };
  var current = null;
  var soundActive = () => current?.audio === "starting" || current?.audio === "playing";
  function render(view) {
    current = view;
    const root = el("popup");
    root.dataset["kind"] = view.kind;
    root.dataset["audio"] = view.audio;
    el("kind").textContent = view.kind === "test" ? "Test" : "Adhan";
    el("title-ar").textContent = view.titleAr ?? "";
    el("title-ar").hidden = !view.titleAr;
    el("title-fr").textContent = view.titleFr;
    el("time").textContent = view.time;
    el("where").textContent = `${view.locationName} \xB7 ${view.dateText}`;
    el("where").title = `Heure locale (${view.timezone})`;
    const status = STATUS[view.audio];
    el("status").textContent = view.detail ? `${status} : ${view.detail}` : status;
    el("action").textContent = soundActive() ? "Arr\xEAter l'adhan" : "Fermer";
    document.title = `${view.titleFr} ${view.time} \xB7 Salat PC`;
  }
  window.popup.onView(render);
  el("action").addEventListener("click", () => window.popup.send({ type: soundActive() ? "stop" : "close" }));
  el("close").addEventListener("click", () => window.popup.send({ type: "close" }));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") window.popup.send({ type: "close" });
  });
  window.popup.send({ type: "ready" });
})();
//# sourceMappingURL=popup.js.map
