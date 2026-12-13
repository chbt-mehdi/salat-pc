// src/preload/main-preload.ts
var import_electron = require("electron");

// src/shared/api.ts
var IPC = {
  getState: "salat:get-state",
  updateSettings: "salat:update-settings",
  setLocation: "salat:set-location",
  completeOnboarding: "salat:complete-onboarding",
  importSound: "salat:import-sound",
  removeSound: "salat:remove-sound",
  testSound: "salat:test-sound",
  testAlarm: "salat:test-alarm",
  testReminder: "salat:test-reminder",
  stopAdhan: "salat:stop-adhan",
  syncNow: "salat:sync-now",
  setLaunchAtLogin: "salat:set-launch-at-login",
  openLog: "salat:open-log",
  openDataFolder: "salat:open-data-folder",
  createDesktopShortcut: "salat:create-desktop-shortcut",
  dismissNotice: "salat:dismiss-notice",
  stateChanged: "salat:state-changed"
};

// src/preload/main-preload.ts
var api = {
  getState: () => import_electron.ipcRenderer.invoke(IPC.getState),
  updateSettings: (patch) => import_electron.ipcRenderer.invoke(IPC.updateSettings, patch),
  setLocation: (choice, methodId) => import_electron.ipcRenderer.invoke(IPC.setLocation, { choice, methodId }),
  completeOnboarding: () => import_electron.ipcRenderer.invoke(IPC.completeOnboarding),
  importSound: (slot) => import_electron.ipcRenderer.invoke(IPC.importSound, slot),
  removeSound: (slot) => import_electron.ipcRenderer.invoke(IPC.removeSound, slot),
  testSound: (slot) => import_electron.ipcRenderer.invoke(IPC.testSound, slot),
  testAlarmIn10s: () => import_electron.ipcRenderer.invoke(IPC.testAlarm),
  testReminderIn10s: () => import_electron.ipcRenderer.invoke(IPC.testReminder),
  stopAdhan: () => import_electron.ipcRenderer.invoke(IPC.stopAdhan),
  syncNow: () => import_electron.ipcRenderer.invoke(IPC.syncNow),
  setLaunchAtLogin: (enabled) => import_electron.ipcRenderer.invoke(IPC.setLaunchAtLogin, enabled),
  openLog: () => import_electron.ipcRenderer.invoke(IPC.openLog),
  openDataFolder: () => import_electron.ipcRenderer.invoke(IPC.openDataFolder),
  createDesktopShortcut: () => import_electron.ipcRenderer.invoke(IPC.createDesktopShortcut),
  dismissNotice: (id) => import_electron.ipcRenderer.invoke(IPC.dismissNotice, id),
  onState: (listener) => {
    const handler = (_e, state) => listener(state);
    import_electron.ipcRenderer.on(IPC.stateChanged, handler);
    return () => {
      import_electron.ipcRenderer.removeListener(IPC.stateChanged, handler);
    };
  }
};
import_electron.contextBridge.exposeInMainWorld("salat", api);
//# sourceMappingURL=main-preload.cjs.map
