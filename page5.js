const messages = [
  "You are the best! ❤️",
  "Something magical is coming... ✨",
  "You look amazing Everyday! 🌟"
];

function openGift(index) {
  const gift = document.getElementById(`gift${index}`);
  if (gift.classList.contains('opened')) return;

  gift.classList.add('opened');
  gift.parentElement.classList.add('gift-opened');

  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#ff4d6d', '#ffb703', '#ffffff']
  });

  const messageDiv = document.getElementById('message');
  messageDiv.innerText = messages[index - 1] || "A special surprise for you!";
  
  // Show next button after first gift is opened
  document.getElementById('nextBtn').style.display = 'block';
}

function goNext() {
  window.location.href = "cake.html";
}