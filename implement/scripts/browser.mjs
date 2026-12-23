// Finds a Chromium-family browser for qa-deck.mjs and export-deck.mjs.
import { spawn } from "node:child_process";
import { once } from "node:events";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

const { PROGRAMFILES = "", LOCALAPPDATA = "" } = process.env;
const PROGRAMFILES_X86 = process.env["PROGRAMFILES(X86)"] || "";
const candidates = {
  win32: [
    path.join(PROGRAMFILES, "Google/Chrome/Application/chrome.exe"),
    path.join(PROGRAMFILES_X86, "Google/Chrome/Application/chrome.exe"),
    path.join(LOCALAPPDATA, "Google/Chrome/Application/chrome.exe"),
    path.join(PROGRAMFILES_X86, "Microsoft/Edge/Application/msedge.exe"),
    path.join(PROGRAMFILES, "Microsoft/Edge/Application/msedge.exe"),
  ],
  darwin: [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  ],
  linux: ["chromium", "chromium-browser", "google-chrome", "google-chrome-stable", "microsoft-edge", "microsoft-edge-stable"]
    .flatMap((name) => (process.env.PATH ?? "").split(":").filter(Boolean).map((dir) => path.join(dir, name))),
};

// CHROMIUM wins; then a known install path; on Linux, the first known name on PATH.
export const defaultBrowser = () =>
  process.env.CHROMIUM || (candidates[process.platform] ?? []).find((p) => existsSync(p)) || "chromium";

// --password-store=basic: without it, Chromium on a Linux desktop started from SSH or a service
// waits on the KDE/GNOME keyring over D-Bus and every network request (web fonts) hangs.
export const browserFlags = ["--headless=new", "--password-store=basic", "--no-sandbox", "--disable-gpu", "--hide-scrollbars"];

export async function startBrowser(binary, purpose) {
  const profileOverride = process.env.PRESGEN_PROFILE_DIR;
  const profileRoot = path.resolve(profileOverride || tmpdir());
  await mkdir(profileRoot, { recursive: true });
  const profile = await mkdtemp(path.join(profileRoot, `presgen-${purpose}-`));
  // Chromium also creates its singleton socket under its process temp directory.
  const env = process.platform !== "win32"
    ? { ...process.env, TMPDIR: profile }
    : process.env;
  const chrome = spawn(binary, [...browserFlags,
    "--remote-debugging-port=0", `--user-data-dir=${profile}`, "about:blank"],
    { env, stdio: ["ignore", "ignore", "pipe"] });

  try {
    const wsUrl = await new Promise((resolve, reject) => {
      let stderr = "";
      const timer = setTimeout(() => fail("timed out waiting for DevTools"), 20000);
      function fail(reason) {
        clearTimeout(timer);
        reject(new Error(`Cannot start Chromium (${binary}): ${reason}. ` +
          `Profile created under ${profileRoot}. Set PRESGEN_PROFILE_DIR to a short path on a local filesystem if the profile cannot start.` +
          (stderr.trim() ? `\n${stderr.trim()}` : "")));
      }
      chrome.stderr.on("data", (data) => {
        stderr = (stderr + data).slice(-4096);
        const match = stderr.match(/DevTools listening on (ws:\/\/\S+)/);
        if (match) {
          clearTimeout(timer);
          resolve(match[1]);
        }
      });
      chrome.once("error", (error) => fail(error.message));
      chrome.once("exit", (code, signal) => fail(`exited with ${signal || code}`));
    });
    return { chrome, profile, wsUrl };
  } catch (error) {
    await stopBrowser(chrome, profile);
    throw error;
  }
}

export async function stopBrowser(chrome, profile) {
  if (chrome.pid && chrome.exitCode === null && chrome.signalCode === null) {
    const closed = once(chrome, "exit", { signal: AbortSignal.timeout(2000) });
    chrome.kill();
    try {
      await closed;
    } catch (error) {
      if (error.name !== "AbortError") throw error;
      chrome.kill("SIGKILL");
    }
  }
  await rm(profile, { recursive: true, force: true, maxRetries: 3 });
}

// Check the actual DOM after navigation rather than reading the requested hash or slide counter.
export const activeSlideCheck = (index) => `(() => {
  const active = document.querySelectorAll(".slide.active");
  return active.length === 1 && active[0] === document.querySelectorAll(".slide")[${index}];
})()`;
