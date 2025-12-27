const input = document.querySelector(".text-input");
const btnGenerate = document.querySelector(".btn-generator");
const bodyContainer = document.querySelector(".body-container");
const Ol = document.querySelector(".body-container-list");
let btnCopy;
const listCode = document.getElementsByClassName("code");

input.addEventListener("input", () => {
  input.value = input.value.replace(/\D/g, "");
});

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") generate();
});
btnGenerate.addEventListener("click", generate);

// TO MANAGE THE CLICK OF THE GENERATE BUTTON THAT WILL CREATE AFTER AND COPY THE CODE
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn-copy");
  if (!btn) return;
  const li = btn.closest(".one-generated");
  const divText = li.querySelector(".code");
  navigator.clipboard.writeText(divText.textContent);
  btn.classList.add("copied");
});

// to create the li s on html based on number gived by user
function generate() {
  if (input.value === "") {
    prompt("Please, you have to enter a number");
  } else if (String(input.value) === "0") {
    prompt("Please, enter a number sup than 0");
  } else {
    Ol.innerHTML = "";
    bodyContainer.classList.remove("hidden");
    for (let i = 0; i < input.value; i++) {
      Ol.appendChild(createLi(genertorCode(), i + 1));
    }
    btnCopy = document.getElementsByClassName("btn-copy");
  }
}

// a function that create a Li with its elements to add after to the Ol
function createLi(codeGenerated, i) {
  const ic = document.createElement("i");
  ic.classList.add("fa-solid", "fa-copy");
  const btn = document.createElement("button");
  btn.classList.add("btn-copy");
  btn.appendChild(ic);
  const div = document.createElement("div");
  div.classList.add("code");
  div.textContent = codeGenerated;
  const p = document.createElement("p");
  p.classList.add("order-code");
  p.textContent = `${i}.`;
  const li = document.createElement("li");
  li.classList.add("one-generated");
  li.appendChild(p);
  li.appendChild(div);
  li.appendChild(btn);
  return li;
}

// a function to generate a code of gift card randemly
function genertorCode() {
  let codeAll;
  const codeA = String.fromCharCode(Math.floor(Math.random() * 26) + 65);
  const codeB = String(Math.floor(Math.random() * 99 + 1)); //entre 1 et 99
  const codeC = String.fromCharCode(Math.floor(Math.random() * 26) + 65);
  const codeD = String.fromCharCode(Math.floor(Math.random() * 26) + 65);
  const codeE = String(Math.floor(Math.random() * 99 + 1)); //entre 1 et 99
  const currentYear = "-" + String(new Date().getFullYear() + 1) + "-";
  const codeF = String(Math.floor(Math.random() * 99 + 1)); //entre 1 et 99
  codeAll = codeA + codeB + codeC + codeD + codeE + currentYear + codeF;
  return codeAll;
}
