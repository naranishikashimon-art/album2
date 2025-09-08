// スクロールでフェードインする処理
const events = document.querySelectorAll(".event");

function checkVisibility() {
  const triggerBottom = window.innerHeight * 0.85;

  events.forEach((event) => {
    const eventTop = event.getBoundingClientRect().top;

    if (eventTop < triggerBottom) {
      event.classList.add("visible");
    }
  });
}

// 初回チェックとスクロールイベント
window.addEventListener("scroll", checkVisibility);
window.addEventListener("load", checkVisibility);
