function getPreferredTheme() {
  const stored = localStorage.getItem("theme");
  if (stored === "light" || stored === "dark") return stored;
  return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("theme", theme);
  const icon = document.getElementById("themeIcon");
  if (icon) icon.textContent = theme === "light" ? "◑" : "◐";
}

function setupThemeToggle() {
  const toggle = document.getElementById("themeToggle");
  if (!toggle) return;
  toggle.addEventListener("click", () => {
    const current = document.documentElement.dataset.theme || getPreferredTheme();
    setTheme(current === "light" ? "dark" : "light");
  });
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "readonly");
  textarea.style.position = "absolute";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
}

function setupCopyEmail() {
  const button = document.getElementById("copyEmail");
  const link = document.getElementById("emailLink");
  const status = document.getElementById("copyStatus");
  if (!button || !link) return;

  button.addEventListener("click", async () => {
    const email = (link.textContent || "").trim();
    if (!email) return;
    try {
      await copyText(email);
      if (status) status.textContent = "Copied to clipboard.";
      button.textContent = "Copied";
      window.setTimeout(() => {
        button.textContent = "Copy";
        if (status) status.textContent = "";
      }, 1600);
    } catch {
      if (status) status.textContent = "Copy failed. You can select and copy the email above.";
    }
  });
}

function setupYear() {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
}

function setupBackToTop() {
  const link = document.getElementById("backToTop");
  if (!link) return;
  link.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

setTheme(getPreferredTheme());
setupThemeToggle();
setupCopyEmail();
setupYear();
setupBackToTop();

