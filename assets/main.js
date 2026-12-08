(() => {
  const config = window.STORYMINT_CONFIG || {};
  const email = config.email || "hello.storymintstudios@gmail.com";
  document.querySelectorAll("[data-contact-email]").forEach((link) => {
    link.href = `mailto:${email}`;
    link.textContent = email;
    const icon = document.createElement("span"); icon.setAttribute("aria-hidden", "true"); icon.textContent = " ↗";
    link.append(icon);
  });
  document.querySelectorAll("[data-social]").forEach((link) => {
    const url = config.social && config.social[link.dataset.social];
    if (url) { link.href = url; link.target = "_blank"; link.rel = "noopener noreferrer"; }
    else { link.href = "#contact"; link.title = `${link.textContent} profile link coming soon`; }
  });
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("is-open", !open);
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false"); nav.classList.remove("is-open");
  }));
  const select = document.querySelector("#package-select");
  document.querySelectorAll("[data-package]").forEach((button) => button.addEventListener("click", () => {
    const target = [...select.options].find((o) => o.textContent.startsWith(button.dataset.package));
    if (target) select.value = target.value;
  }));
  document.querySelector("#email-enquiry").addEventListener("click", () => {
    const details = document.querySelector("#project-note").value.trim();
    const subject = encodeURIComponent(`STORYMINT STUDIO enquiry — ${select.value}`);
    const body = encodeURIComponent(`Hello STORYMINT STUDIO,\n\nI'm interested in: ${select.value}\n\nA few details: ${details || "(Add a few project details here)"}\n\nThank you!`);
    document.querySelector("#form-hint").textContent = "Your email app should open with a draft. Review it and press Send when ready.";
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  });
  document.querySelector("#year").textContent = new Date().getFullYear();
})();
