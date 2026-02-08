const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

const title = document.getElementById("title");
const text = document.getElementById("text");
const question = document.getElementById("question");
const buttons = document.getElementById("buttons");
const final = document.getElementById("final");

function moveNo() {
  const x = Math.random() * 180 - 90;
  const y = Math.random() * 40 - 20;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

noBtn.addEventListener("mouseover", moveNo);
noBtn.addEventListener("click", moveNo);

yesBtn.addEventListener("click", () => {
  title.style.display = "none";
  text.style.display = "none";
  question.style.display = "none";
  buttons.style.display = "none";

  final.style.display = "block";
});
