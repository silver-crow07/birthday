function openLetter() {
  const envelope = document.querySelector('.envelope');
  if (envelope.classList.contains('open')) return;

  envelope.classList.add('open');

  confetti({
    particleCount: 150,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#ff4d6d', '#ffb703', '#ffffff']
  });
}

function goBack() {
  window.location.href = "index.html";
}