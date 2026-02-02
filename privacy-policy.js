(() => {
  const button = document.querySelector(".copy");
  if (!button) return;
  const safeWord = button.getAttribute("data-safe-word") || "";

  const flash = (message) => {
    const original = button.textContent;
    button.textContent = message;
    button.disabled = true;
    setTimeout(() => {
      button.textContent = original;
      button.disabled = false;
    }, 1600);
  };

  button.addEventListener("click", async () => {
    if (!safeWord) {
      flash("Safe word missing");
      return;
    }
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(safeWord);
        flash("Safe word copied");
      } else {
        const temp = document.createElement("textarea");
        temp.value = safeWord;
        temp.setAttribute("readonly", "");
        temp.style.position = "absolute";
        temp.style.left = "-9999px";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
        flash("Safe word copied");
      }
    } catch (err) {
      flash("Copy failed");
    }
  });
})();