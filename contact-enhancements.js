(() => {
  const phoneNumbers = ["09229812051", "09337039971"];
  const addPhoneLinks = () => {
    const footer = document.querySelector(".footer-inner");
    if (footer && !footer.querySelector(".footer-phones")) {
      const wrap = document.createElement("div");
      wrap.className = "footer-phones";
      wrap.setAttribute("aria-label", "Phone numbers");
      phoneNumbers.forEach((number) => {
        const link = document.createElement("a");
        link.href = `tel:${number}`;
        link.textContent = number;
        link.setAttribute("aria-label", `Call ${number}`);
        wrap.appendChild(link);
      });
      const mid = footer.querySelector(".footer-mid");
      (mid || footer).appendChild(wrap);
    }
    const links = document.querySelector(".contact-links");
    if (links) {
      phoneNumbers.forEach((number) => {
        if (links.querySelector(`[href="tel:${number}"]`)) return;
        const a = document.createElement("a");
        a.href = `tel:${number}`;
        a.textContent = number;
        a.setAttribute("aria-label", `Call ${number}`);
        const icon = document.createElement("span");
        icon.textContent = "☎";
        icon.setAttribute("aria-hidden", "true");
        const label = document.createElement("strong");
        label.textContent = number;
        a.replaceChildren(icon, label);
        links.appendChild(a);
      });
    }
  };
  const start = () => {
    addPhoneLinks();
    const observer = new MutationObserver(addPhoneLinks);
    observer.observe(document.getElementById("root") || document.body, { childList: true, subtree: true });
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start, { once: true });
  else start();
})();
