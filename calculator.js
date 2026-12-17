const btns = document.querySelectorAll(".bns");
const result = document.querySelector("#display");

const operators = ["+", "-", "*", "/"];


// Calculator button functionality

btns.forEach((ele) => {

    ele.addEventListener("click", (event) => {

        const value = event.target.textContent;
        let current = result.value;


        // AC - Clear display

        if (value === "AC") {
            result.value = "";
            return;
        }


        // DEL - Delete single character

        if (value === "DEL") {
            result.value = current.slice(0, -1);
            return;
        }


        // Equal - Calculate result

        if (value === "=") {

            if (current === "") return;

            // Prevent incomplete expressions

            if (operators.includes(current.slice(-1)) || current === "-") {
                result.value = "Error";
                return;
            }

            try {

                const answer = eval(current);

                if (!Number.isFinite(answer)) {
                    result.value = "Error";
                }

                else {
                    result.value = String(
                        Number(answer.toFixed(10))
                    );
                }

            }

            catch {
                result.value = "Error";
            }

            return;
        }


        // Reset after error

        if (current === "Error") {
            current = "";
            result.value = "";
        }


        // Start fresh calculation after previous result

        if (result.dataset.calculated === "true") {

            if (!operators.includes(value) && value !== ".") {
                result.value = "";
                current = "";
            }

            result.dataset.calculated = "false";
        }


        // Decimal validation

        if (value === ".") {

            const lastNumber = current.split(/[+\-*/]/).pop();

            // Prevent multiple decimal points

            if (lastNumber.includes(".")) return;

            // Add zero before decimal

            if (lastNumber === "") {
                result.value += "0";
            }

            result.value += ".";

            return;
        }


        // Operator validation

        if (operators.includes(value)) {

            // Allow negative number at the beginning

            if (current === "") {

                if (value === "-") {
                    result.value = "-";
                }

                return;
            }


            const lastChar = current.slice(-1);


            // Replace previous operator

            if (operators.includes(lastChar)) {

                result.value = current.slice(0, -1) + value;

            }

            else {

                result.value += value;

            }

            return;
        }


        // Number input

        if (/^[0-9]$/.test(value)) {

            result.value += value;

        }

    });

});


// Mark calculation result

document.querySelector(".equal").addEventListener("click", () => {

    if (result.value !== "" && result.value !== "Error") {
        result.dataset.calculated = "true";
    }

});


// Keyboard support

document.addEventListener("keydown", (event) => {

    const key = event.key;

    // Prevent default Enter behaviour

    if (key === "Enter" || key === "=") {

        event.preventDefault();
        document.querySelector(".equal").click();

    }

    // Backspace

    else if (key === "Backspace") {

        document.querySelector('[data-action="delete"]')?.click();

        if (!document.querySelector('[data-action="delete"]')) {
            const delButton = [...btns].find(
                btn => btn.textContent === "DEL"
            );

            delButton?.click();
        }

    }

    // Escape - Clear

    else if (key === "Escape") {

        const acButton = [...btns].find(
            btn => btn.textContent === "AC"
        );

        acButton?.click();

    }

    // Numbers and operators

    else if (/^[0-9.+*/-]$/.test(key)) {

        const button = [...btns].find(
            btn => btn.textContent === key
        );

        button?.click();

    }

});