(() => {
  const repository = "https://github.com/ElemencidAurlien/FocusGuard";
  const destinations = {
    repo: repository,
    source: repository + "/blob/main/README.md",
    windows: repository + "/tree/main/release",
    android: repository + "/tree/main/release-mobile",
  };
  const requested = new URLSearchParams(window.location.search).get("target");
  const destination = destinations[requested] || destinations.repo;
  const link = document.getElementById("continue-link");
  if (link) link.href = destination;
  window.setTimeout(() => window.location.replace(destination), 1500);
})();
