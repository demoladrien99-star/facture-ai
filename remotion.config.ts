// See all configuration options: https://remotion.dev/docs/config
// Each option can also be passed as a CLI flag.
import fs from "node:fs";
import path from "node:path";
import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setConcurrency("100%");

// Remotion normally downloads its own Chrome Headless Shell. In sandboxes where that
// download host is blocked, reuse a preinstalled one: REMOTION_BROWSER_EXECUTABLE wins,
// otherwise the Playwright headless shell under /opt/pw-browsers is picked up if present.
const findPreinstalledBrowser = (): string | null => {
  const fromEnv = process.env.REMOTION_BROWSER_EXECUTABLE;
  if (fromEnv && fs.existsSync(fromEnv)) return fromEnv;
  const root = "/opt/pw-browsers";
  if (!fs.existsSync(root)) return null;
  for (const dir of fs.readdirSync(root).filter((d) => d.startsWith("chromium_headless_shell-"))) {
    for (const sub of fs.readdirSync(path.join(root, dir))) {
      const bin = path.join(root, dir, sub, "chrome-headless-shell");
      if (fs.existsSync(bin)) return bin;
    }
  }
  return null;
};

const browser = findPreinstalledBrowser();
if (browser) Config.setBrowserExecutable(browser);
