// Calculator functionality
let current = "0";
let previous = null;
let operator = null;
let startNew = false;

const screen = document.getElementById("screen");

function updateScreen() {
    screen.textContent = current;
}
// Function to handle number input
 function inputDigit(d){
    if(current ==="Error"||startNew){
        current = d;
        startNew= false;
        } else if(current === "0") {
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