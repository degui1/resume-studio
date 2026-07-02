import { contextBridge } from "electron";

contextBridge.exposeInMainWorld("resumeStudio", {
  appName: "Resume Studio"
});
