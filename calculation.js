        function addValues() {
    let inputs = document.querySelectorAll(".num");
    let sum = 0;

    inputs.forEach(input => {
        sum = sum + (parseFloat(input.value) || 0);
    });

    document.getElementById("result").innerText = "Result: " + sum;
}