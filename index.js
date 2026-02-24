let total = 0;

function addExpense() {

    let desc = document.getElementById("desc").value;
    let amount = document.getElementById("amount").value;

    if(desc === "" || amount === "") {
        alert("Please enter data");
        return;
    }

    let li = document.createElement("li");
    li.textContent = desc + " : ₹" + amount;

    document.getElementById("list").appendChild(li);

    total = total + Number(amount);
    document.getElementById("total").textContent = total;

}