const display = document.getElementById("display");
let current = "";

function updateDisplay() {
    display.textContent = current || "0";
}

function append(value) {
    current += value;
    updateDisplay();
}

function calculate() {
    try {
        current = eval(current).toString();
    } catch {
        current = "Error";
    }
    updateDisplay();
}

function clearDisplay() {
    current = "";
    updateDisplay();
}

function backspace() {
    current = current.slice(0, -1);
    updateDisplay();
}

document.querySelectorAll(".number").forEach(btn => {
    btn.onclick = () => append(btn.textContent);
});

document.querySelectorAll(".operator").forEach(btn => {
    btn.onclick = () => append(btn.textContent);
});

document.querySelector(".equal").onclick = calculate;
document.querySelector(".clear").onclick = clearDisplay;
document.querySelector(".back").onclick = backspace;

// keyboard support
document.addEventListener("keydown", (e) => {
    if ((e.key >= "0" && e.key <= "9") || "+-*/.".includes(e.key)) {
        append(e.key);
    } else if (e.key === "Enter") {
        calculate();
    } else if (e.key === "Backspace") {
        backspace();
    } else if (e.key.toLowerCase() === "c") {
        clearDisplay();
    }
});