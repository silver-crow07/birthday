function blowCandles() {
  const flame = document.getElementById('flame');
  const blowBtn = document.getElementById('blowBtn');
  const nextBtn = document.getElementById('nextBtn');
  const title = document.getElementById('cakeTitle');

  // Animation for blowing out
  flame.style.animation = 'none';
  flame.style.transition = 'all 0.5s ease';
  flame.style.opacity = '0';
  flame.style.transform = 'translateX(-50%) scale(0)';

  confetti({
    particleCount: 150,
    spread: 70,
    origin: { y: 0.6 }
  });

  title.innerText = "Wish Granted! ✨";
  blowBtn.style.display = 'none';
  nextBtn.style.display = 'block';
}

function goNext() {
  window.location.href = "memories.html";
}