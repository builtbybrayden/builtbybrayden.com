/* runs in <head>: flag JS on, and skip the boot screen if seen this session or motion is reduced */
document.documentElement.className = "js";
try {
  if (sessionStorage.getItem("bbb-boot") || matchMedia("(prefers-reduced-motion: reduce)").matches)
    document.documentElement.className += " booted";
} catch (e) {}
