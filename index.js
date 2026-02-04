let pushBtn = document.querySelector("#pushBtn");
let popBtn = document.querySelector("#popBtn");
let resetBtn = document.querySelector("#resetBtn");
let input = document.querySelector("#stackInput");

let topSpan = document.querySelector("#top");
let recentPush = document.querySelector("#recentPush");
let recentPop = document.querySelector("#recentPop");
let sizeSpan = document.querySelector("#size");
let message = document.querySelector("#message");
let bucket = document.querySelector("#bucket");

let stack = [];
const MAX_SIZE = 5; // Limit of stack

// ✅ Push Function
pushBtn.addEventListener("click", () => {
  let value = input.value.trim();

  if (value === "") {
    message.innerText = "⚠️ Enter a value before pushing!";
    return;
  }

  if (stack.length >= MAX_SIZE) {
    message.innerText = "❌ Stack Overflow!";
    return;
  }

  // Push to stack
  stack.push(value);

  // Create new element div
  let newEl = document.createElement("div");
  newEl.classList.add("stack-element");
  newEl.innerText = value;
  bucket.appendChild(newEl);

  // Update info
  topSpan.innerText = value;
  recentPush.innerText = value;
  sizeSpan.innerText = stack.length;
  message.innerText = `✅ ${value} pushed into stack`;

  input.value = ""; // clear input
});

// ✅ Pop Function
popBtn.addEventListener("click", () => {
  if (stack.length === 0) {
    message.innerText = "❌ Stack Underflow!";
    return;
  }

  // Pop from stack
  let poppedValue = stack.pop();

  // Remove last element from bucket
  bucket.removeChild(bucket.lastElementChild);

  // Update info
  topSpan.innerText = stack.length > 0 ? stack[stack.length - 1] : "None";
  recentPop.innerText = poppedValue;
  sizeSpan.innerText = stack.length;
  message.innerText = `✅ ${poppedValue} popped from stack`;
});

// ✅ Reset Function
resetBtn.addEventListener("click", () => {
  stack = [];

  // Clear bucket
  bucket.innerHTML = "";

  // Reset info
  topSpan.innerText = "None";
  recentPush.innerText = "None";
  recentPop.innerText = "None";
  sizeSpan.innerText = "0";
  message.innerText = "🔄 Stack has been reset!";
});
