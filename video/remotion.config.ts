/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
// Logos and portraits come from the site itself, so a video never shows an old one.
Config.setPublicDir("../public");
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);
