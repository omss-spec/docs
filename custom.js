const rejectBtn = document.querySelector(
  "button[data-testid='consent-banner-reject-button']"
);

if (rejectBtn) {
  Object.assign(rejectBtn.style, {
    backgroundColor: "rgb(var(--primary-dark))",
    color: "#fff",
    border: "none",
  });

  rejectBtn.addEventListener("mouseenter", () => {
    rejectBtn.style.backgroundColor = "rgb(var(--primary-dark))";
    rejectBtn.style.opacity = "0.9";
  });

  rejectBtn.addEventListener("mouseleave", () => {
    rejectBtn.style.opacity = "1";
  });
}

const acceptBtn = document.querySelector(
  "button[data-testid='consent-banner-accept-button']"
);

if (acceptBtn) {
  Object.assign(acceptBtn.style, {
    background: "transparent",
    color: "#4b5563",
    border: "none",
  });

  acceptBtn.addEventListener("mouseenter", () => {
    acceptBtn.style.background = "transparent";
    acceptBtn.style.color = "#111827";
    acceptBtn.style.opacity = "1";
  });

  acceptBtn.addEventListener("mouseleave", () => {
    acceptBtn.style.color = "#4b5563";
  });
}