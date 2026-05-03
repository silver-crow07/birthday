function moveNo() {
  const btn = document.getElementById("noBtn");
  
  // Get viewport dimensions
  const vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
  const vh = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0);
  
  // Get button dimensions
  const btnRect = btn.getBoundingClientRect();
  
  // Calculate random positions within the viewport, leaving some margin
  const randomX = Math.floor(Math.random() * (vw - btnRect.width - 100)) + 50;
  const randomY = Math.floor(Math.random() * (vh - btnRect.height - 100)) + 50;
  
  // Since the button is absolute inside .btns, we need to adjust for that
  // Or simpler: change it to fixed while moving
  btn.style.position = 'fixed';
  btn.style.left = `${randomX}px`;
  btn.style.top = `${randomY}px`;
  btn.style.zIndex = '1000';
}

function goNext() {
  window.location.href = "page5.html";
}