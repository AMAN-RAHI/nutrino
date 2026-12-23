document.querySelectorAll("[data-share]").forEach((button) => {
  button.addEventListener("click", async () => {
    const status = button.parentElement.querySelector("[data-share-status]");
    const shareData = {
      title: document.title,
      text: "Nutrino Field Notes",
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        status.textContent = "Thanks for sharing.";
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(shareData.url);
      status.textContent = "Page link copied.";
    } catch {
      status.textContent = "Sharing is unavailable here. Copy the page address from your browser.";
    }
  });
});
