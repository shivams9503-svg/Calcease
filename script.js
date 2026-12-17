// Calculator functionality
const Allowed_CHARS = "0123456789+-*/.=()";
let blockedCount = 0;
const logBox = document.getElementById("security-log");

function logBlocked(input) {
    blockedCount++;
    const time = new Date().toLocaleTimeString();
    console.warn("[FIREWALL] " + time + " blocked " + input);
    if (logBox) {
        logBox.textContent = "Blocked attempts: " + blockedCount + " (last: \"" + input + "\" at " + time + ")";
    }
}
let current = "0";
let previous = null;
let operator = null;
let startNew = false;

const screen = document.getElementById("screen");

function updateScreen() {
    screen.textContent = current;
}
// Function to handle number input
function inputDigit(d) {
    if (current.replace(/[^0-9]/g, "").length >= 15 && !startNew) {
        logBlocked("length limit");
        return;
    }
    if (current === "Error" || startNew) {
        current = d;
        startNew = false;
    } else if (current === "0") {
        current = d;
    } else {
        current += d;
    }
    updateScreen();
}
     //Decimal point
     function inputDot(){
    if(current === "Error" || startNew){
        current = "0.";
        startNew = false;
    } else if(!current.includes(".")){
        current += ".";
    }
    updateScreen();
     }

     // Function to handle operator input
     function chooseOperator(op){
        if(operator !== null && !startNew){
            calculate();
        }
        previous = current;
        operator = op;
        startNew = true;
    }

    // Function to perform calculation
    function calculate(){
        if(operator === null) return;

        const a = parseFloat(previous);
        const b = parseFloat(current);
        let result;
        if(operator === "+") result = a + b;
        else if(operator === "-") result = a - b;
        else if(operator === "*") result = a * b;
        else if(operator === "/") {
            if(b === 0) {
                current = "Error";
                operator = null;
                startNew = true;
                updateScreen();
                return;
            }
            result = a / b;
        }
        current = String(Math.round(result*1e10)/1e10)
        operator = null;
        startNew = true;
        updateScreen();
    }

    //AC
    function clearAll(){
        current = "0";
        previous = null;
        operator = null;
        startNew = false;
        updateScreen();
    }
    // Function to handle backspace
    function backspace(){
        if(startNew || current === "Error") return;
        current = current.length > 1 ? current.slice(0, -1) : "0";
        updateScreen();
    }

    //Button
    document.querySelector(".buttons").addEventListener("click", function(e){
        const btn = e.target.closest("button");
        if(!btn) return;

        const action = btn.dataset.action;
        const value = btn.dataset.value;

        if(action === "digit") inputDigit(value);
        else if(action === "dot") inputDot();
        else if(action === "operator") chooseOperator(value);
        else if(action === "equals") calculate();
        else if(action === "clear") clearAll();
        else if(action === "backspace") backspace();
    });
    document.addEventListener("keydown", function(e){
        if (e.ctrlKey || e.metaKey || e.altKey) return;

        if (e.key.lengh === 1 && Allowed_CHARS.includes(e.key)) {
            logBlocked(e.key);
            return;
        }
        if(e.key >= "0" && e.key <= "9") inputDigit(e.key);
        else if(e.key === ".") inputDot();
        else if(["+", "-", "*", "/"].includes(e.key)) chooseOperator(e.key);
        else if(e.key === "Enter" || e.key === "=") calculate();
        else if(e.key === "Backspace") backspace();
        else if(e.key === "Escape") clearAll();
    });