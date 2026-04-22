const table = document.querySelector(".title");
const calculator = document.querySelector(".calculator-body");

var arr = [];
let index = 0;
let indexResult = false;

function checker(variable, message) {
    if (variable) {
        console.log(`[Y] class [${message}] founded!`);
    } else {
        console.log(`[N] class [${message}] not found!`);
    }
};

function add(value) {
    if (indexResult == true) {
        if (
            (value == '+') || (value == '-') || (value == '*') || (value == '/')
        ) {
            clearDisplay();
            console.log("symbol not added");
        } else {
            clearDisplay();
            display.value += value;
            arr[index] += value;
            arr[index] = arr[index].slice(9);
            index += 1;
        }
    } else if (indexResult == false) {
        if (
            (value == '+' && (arr[index-1] == '-' || arr[index-1] == '+' || arr[index-1] == '*' || arr[index-1] == '/')) ||
            (value == '-' && (arr[index-1] == '-' || arr[index-1] == '+' || arr[index-1] == '*' || arr[index-1] == '/')) ||
            (value == '*' && (arr[index-1] == '-' || arr[index-1] == '+' || arr[index-1] == '*' || arr[index-1] == '/')) ||
            (value == '/' && (arr[index-1] == '-' || arr[index-1] == '+' || arr[index-1] == '*' || arr[index-1] == '/'))
        ) {
            console.log("symbol not added");
        } else if (display.value == 'Error' || display.value == 'Поле пустое') {
            clearDisplay();
            display.value += value;
            arr[index] += value;
            arr[index] = arr[index].slice(9);
            index += 1;
        } else if (display.value == '' && (value == '+' || value == '-' || value == '*' || value == '/')) {
            console.log("Невозможно поставить знак, когда дисплей пустой");
        } else {
            display.value += value;
            arr[index] += value;
            arr[index] = arr[index].slice(9);
            index += 1;
        }
    }
    console.log(`arr[] = ${arr}\nvalue = ${value}\nindexResult = ${indexResult}`);
}

function clearDisplay() {
    display.value = '';
    arr = [];
    index = 0;
    indexResult = false;
}

function calcResult() {
    try {
        display.value = eval(display.value).toFixed(1);
        console.log("Result!");
        indexResult = true;
    } catch (error) {
        if (display.value == '') {
            display.value = 'Поле пустое';
        } else {
            display.value = 'Error';
        }
        
    }
}

function deliteSymbol() {
    display.value = display.value.slice(0, -1);
    
    if (arr.length > 0) {
        arr.pop();  
        index = Math.max(0, index - 1);
    }
}

document.addEventListener("keydown", (event) => {
    switch (event.key) {
        case '1': add('1'); break;
        case '2': add('2'); break;
        case '3': add('3'); break;
        case '4': add('4'); break;
        case '5': add('5'); break;
        case '6': add('6'); break;
        case '7': add('7'); break;
        case '8': add('8'); break;
        case '9': add('9'); break;
        case '0': add('0'); break;
        case '+': add('+'); break;
        case '-': add('-'); break;
        case '*': add('*'); break;
        case '/': add('/'); break;
        case 'Backspace': deliteSymbol(); break;
        case 'Delete': clearDisplay(); break;
        case 'Enter':
        case '=': calcResult(); break;
    }
})

addEventListener("load", setTimeout(() => {
    console.log("->");
    table.style.transitionDuration = '3s';
    table.style.margin = '1vmax auto';
    table.style.transform = 'rotateX(-2deg)';
    calculator.style.transitionDuration = '2s';
    calculator.style.margin = '7vmax auto';
    calculator.style.transform = 'rotateX(1deg)'
    console.log("[x]");
}, 500));