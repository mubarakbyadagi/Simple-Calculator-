const calculate = function(operator)
{
    // HTML input values
    let n1 = parseFloat(document.getElementById("num1").value);

    let n2 = parseFloat(document.getElementById("num2").value);
    // input check karna (agar user ne number nai dala)
    if(isNaN(n1) || isNaN(n2))
    {
        document.getElementById("result").innerText = "Please enter valid numbers!";
        return;
    }

    let result;

    // operator ke hisaab se calculation
    switch(operator)
    {
        case '+':
            result = n1 + n2;
            break;
        case '-':
            result = n1 - n2;
            break;
        case '*':
            result = n1 * n2;
            break;
        case '/':
            if(n2 === 0)
            {
                result = "Cannot divide by zero";

            }
            else{
                result = n1 / n2;
            }
            break;
            default:
                result = "Invalid operator";
        
    }

    // result ko html ko show karna

    document.getElementById("result").innerText = `Result: ${result}`;

};

// buttton event listerner button

const buttons = document.querySelectorAll(".buttons button");
buttons.forEach(btn => {
  btn.addEventListener("click", function() {
    const op = this.getAttribute("data-op");
    calculate(op);
  });
});