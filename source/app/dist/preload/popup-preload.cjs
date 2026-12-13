// src/preload/popup-preload.ts
var import_electron = require("electron");

// src/shared/api.ts
var POPUP_IPC = {
  view: "popup:view",
  action: "popup:action"
};

// src/preload/popup-preload.ts
var bridge = {
  onView: (listener) => {
    import_electron.ipcRenderer.on(POPUP_IPC.view, (_e, view) => listener(view));
  },
  send: (action) => import_electron.ipcRenderer.send(POPUP_IPC.action, action)
};
import_electron.contextBridge.exposeInMainWorld("popup", bridge);
//# sourceMappingURL=popup-preload.cjs.map
