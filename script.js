const text = "Full Stack Developer";
const typedText = document.getElementById("typedText");

let i = 0;

function type() {
  typedText.textContent += text[i];
  i++;

  if (i < text.length) {
    setTimeout(type, 100);
  }
}

type();