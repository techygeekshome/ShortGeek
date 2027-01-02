// Guides menu, "See what's new", and labels on links to our own website saying which app, and
// which part of it, they are in. Nothing is fetched, and nothing opens unless it is clicked.
const GUIDES = [
  ["Find your YouTube channel ID", "what-is-a-youtube-channel-id"],
  ["Upload videos to YouTube with Python", "upload-videos-to-youtube-using-python"],
  ["Put a Short in a Reddit post", "how-to-embed-youtube-shorts-videos-in-reddit"],
  ["Add a subscribe button to your website", "how-to-embed-a-youtube-subscribe-button-on-your-website-in-2026"],
  ["Turn photos into a vertical video", "reelgeek-free-photo-to-vertical-video-windows"],
];
const siteLink = (url, place) =>
  !url.startsWith("https://techygeekshome.info/") || url.includes("utm_") ? url :
    url + (url.includes("?") ? "&" : "?") + "utm_source=app&utm_medium=referral&utm_campaign=shortgeek&utm_content=" + place;
const openLink = (url, place) => window.open(siteLink(url, place), "_blank", "noopener");

function showWhatsNew(updated) {
  const b = document.getElementById("btnWhatsNew");
  b.hidden = !updated;
  b.onclick = () => { b.hidden = true; openLink("https://techygeekshome.info/shortgeek/", "whats-new"); };
}

(function () {
  const button = document.getElementById("btnGuides");
  const menu = document.createElement("div");
  menu.className = "guides-menu";
  menu.hidden = true;
  GUIDES.concat([["More guides at techygeekshome.info", ""]]).forEach(([title, slug]) => {
    const item = document.createElement("button");
    item.textContent = title;
    item.onclick = () => { menu.hidden = true; openLink("https://techygeekshome.info/" + (slug && slug + "/"), "guides"); };
    menu.appendChild(item);
  });
  document.body.appendChild(menu);
  button.setAttribute("aria-haspopup", "true");
  button.addEventListener("click", (e) => {
    e.stopPropagation();
    menu.hidden = !menu.hidden;
    if (menu.hidden) return;
    const b = button.getBoundingClientRect();
    menu.style.left = Math.max(8, Math.min(b.left, innerWidth - menu.offsetWidth - 8)) + "px";
    menu.style.top = (b.bottom + menu.offsetHeight + 12 < innerHeight ? b.bottom + 4 : b.top - menu.offsetHeight - 4) + "px";
    menu.firstChild.focus();
  });
  document.addEventListener("click", () => { menu.hidden = true; });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") menu.hidden = true; });
})();
