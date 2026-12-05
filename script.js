(() => {
  const key = "nox-homepage-visits";
  try {
    const visits = Number(localStorage.getItem(key) || "0") + 1;
    localStorage.setItem(key, String(visits));
    document.getElementById("visitor-count").textContent = String(visits).padStart(6, "0").slice(-6);
  } catch {
    document.getElementById("visitor-count").textContent = "000001";
  }

  const updated = document.getElementById("updated-date");
  if (updated) {
    updated.textContent = new Intl.DateTimeFormat("en-US", {
      month: "long",
      year: "numeric"
    }).format(new Date());
  }
})();
