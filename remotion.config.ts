/**
 * Impostazioni di default per tutte le grafiche:
 * ProRes 4444 con canale alpha (trasparenza) e WebGL via ANGLE (serve alle mappe).
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);

// Export di default: ProRes 4444 con alpha.
// Per un MP4 a inquadratura piena (es. video per un sito) lanciare il render con
// la variabile d'ambiente EXPORT=mp4: allora valgono H.264 + yuv420p.
if (process.env.EXPORT === "mp4") {
  Config.setVideoImageFormat("jpeg");
  Config.setCodec("h264");
  Config.setPixelFormat("yuv420p");
  Config.setCrf(16);
} else {
  Config.setVideoImageFormat("png");
  Config.setCodec("prores");
  Config.setProResProfile("4444");
  Config.setPixelFormat("yuva444p10le");
}

// Mappe (MapLibre): WebGL tramite ANGLE
Config.setChromiumOpenGlRenderer("angle");
