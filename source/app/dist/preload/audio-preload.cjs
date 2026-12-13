// src/preload/audio-preload.ts
var import_electron = require("electron");

// src/shared/api.ts
var PLAYER_IPC = {
  command: "player:command",
  report: "player:report"
};

// src/preload/audio-preload.ts
var bridge = {
  onCommand: (listener) => {
    import_electron.ipcRenderer.on(PLAYER_IPC.command, (_e, cmd) => listener(cmd));
  },
  report: (report) => import_electron.ipcRenderer.send(PLAYER_IPC.report, report)
};
import_electron.contextBridge.exposeInMainWorld("player", bridge);
//# sourceMappingURL=audio-preload.cjs.map
