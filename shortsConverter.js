// ==UserScript==
// @name         YouTube Shorts to Video Converter
// @namespace    http://tampermonkey.net/
// @version      2026-11-23
// @description  Converts Youtube Shorts into videos with standard Youtube video playback interface
// @author       Muhib Islam
// @match        https://www.youtube.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=google.com
// @grant        none
// @run-at       document-start
// ==/UserScript==

function redirectShort() {
  const match = location.pathname.match(/^\/shorts\/([\w-]+)/);
  if (match) {
    location.replace(`https://www.youtube.com/watch?v=${match[1]}`);
  }
}

// Runs on first load
redirectShort();

// YouTube is a single-page app, so this catches navigation without a full reload
window.addEventListener("yt-navigate-start", redirectShort);
window.addEventListener("yt-navigate-finish", redirectShort);