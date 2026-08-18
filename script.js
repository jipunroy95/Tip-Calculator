function calculateTip() {
  let bill = document.getElementById("bill").value;
  let tip = document.getElementById("tip").value;

  bill = Number(bill);
  tip = Number(tip);

  if (bill <= 0 || tip < 0) {
    document.getElementById("result").innerText = "Please enter valid values.";
    return;
  }

  let tipAmount = (bill * tip) / 100 ;
  let total = bill + tipAmount;

  document.getElementById("result").innerText = total.toFixed(2);
}
