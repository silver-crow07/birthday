let input = "";
const correctPassword = "0405"; // change this

function press(num) {
  if (input.length < 4) {
    input += num;
    updateDisplay();
  }
}

function clearInput() {
  input = "";
  updateDisplay();
}

function updateDisplay() {
  document.getElementById("display").innerText = "•".repeat(input.length);
}

function checkPassword() {
  if (input === correctPassword) {
    const display = document.getElementById("display");
    display.style.color = "#4dff88";
    display.innerText = "SUCCESS";
    setTimeout(() => {
      document.getElementById("nextBtn").style.display = "block";
      document.querySelector(".keypad").style.display = "none";
    }, 500);
  } else {
    const display = document.getElementById("display");
    display.style.color = "#ff4d4d";
    display.innerText = "WRONG";
    setTimeout(() => {
      clearInput();
      display.style.color = "var(--primary)";
    }, 1000);
  }
}

function goNext() {
  window.location.href = "page2.html";
}
