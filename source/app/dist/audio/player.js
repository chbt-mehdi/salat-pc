(() => {
  // src/audio/player.ts
  var current = null;
  function mediaErrorText(audio) {
    const code = audio.error?.code;
    switch (code) {
      case 1:
        return "lecture interrompue";
      case 2:
        return "erreur de lecture du fichier";
      case 3:
        return "fichier audio corrompu ou non d\xE9codable";
      case 4:
        return "format audio non pris en charge";
      default:
        return audio.error?.message || "erreur audio inconnue";
    }
  }
  function release(c) {
    c.audio.onended = null;
    c.audio.onerror = null;
    c.audio.pause();
    c.audio.removeAttribute("src");
    c.audio.load();
    URL.revokeObjectURL(c.url);
  }
  function stopCurrent() {
    if (!current) return;
    const c = current;
    current = null;
    c.stopped = true;
    release(c);
    window.player.report({ type: "stopped", playId: c.playId });
  }
  function play(cmd) {
    stopCurrent();
    const url = URL.createObjectURL(new Blob([cmd.data], { type: cmd.mime }));
    const audio = new Audio();
    audio.preload = "auto";
    audio.volume = cmd.volume;
    const c = { playId: cmd.playId, audio, url, stopped: false };
    current = c;
    let started = false;
    let failMessage = null;
    audio.onended = () => {
      if (current === c) current = null;
      release(c);
      window.player.report({ type: "ended", playId: c.playId });
    };
    audio.onerror = () => {
      failMessage = mediaErrorText(audio);
      if (current === c) current = null;
      release(c);
      if (!started) return;
      window.player.report({ type: "error", playId: c.playId, message: failMessage });
    };
    audio.src = url;
    audio.play().then(() => {
      if (c.stopped) return;
      started = true;
      window.player.report({ type: "started", playId: c.playId });
    }).catch((err) => {
      if (c.stopped) return;
      const message = failMessage ?? (audio.error ? mediaErrorText(audio) : String(err?.message ?? err));
      if (current === c) current = null;
      release(c);
      window.player.report({ type: "error", playId: c.playId, message });
    });
  }
  function probe(cmd) {
    const url = URL.createObjectURL(new Blob([cmd.data], { type: cmd.mime }));
    const audio = new Audio();
    audio.preload = "metadata";
    const done = () => {
      audio.onloadedmetadata = null;
      audio.onerror = null;
      audio.removeAttribute("src");
      audio.load();
      URL.revokeObjectURL(url);
    };
    audio.onloadedmetadata = () => {
      const d = Number.isFinite(audio.duration) ? audio.duration : 0;
      done();
      window.player.report({ type: "probed", playId: cmd.playId, durationSec: d });
    };
    audio.onerror = () => {
      const message = mediaErrorText(audio);
      done();
      window.player.report({ type: "probe-error", playId: cmd.playId, message });
    };
    audio.src = url;
  }
  window.player.onCommand((cmd) => {
    switch (cmd.type) {
      case "play":
        play(cmd);
        break;
      case "probe":
        probe(cmd);
        break;
      case "stop":
        if (!cmd.playId || current?.playId === cmd.playId) stopCurrent();
        break;
    }
  });
  window.player.report({ type: "ready" });
})();
//# sourceMappingURL=player.js.map
