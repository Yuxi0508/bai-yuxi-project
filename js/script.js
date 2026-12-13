const billInput = document.getElementById("bill");
const peopleInput = document.getElementById("people");
const tipSelect = document.getElementById("tip");
const results = document.getElementById("results");
const errorMessage = document.getElementById("error-message");
const calculateButton = document.getElementById("calculate");

// Calculate in cents to keep the final shares equal to the total.
function calculateTotal(billCents, tipPercent) {
  const tipCents = Math.round(billCents * tipPercent / 100);
  return billCents + tipCents;
}

function formatMoney(cents) {
  return "$" + (cents / 100).toFixed(2);
}

function showResults(billCents, people, tipPercent) {
  const totalCents = calculateTotal(billCents, tipPercent);
  const baseShare = Math.floor(totalCents / people);
  const extraCents = totalCents % people;

  const summary = document.createElement("p");
  summary.textContent = "Total including tip: " + formatMoney(totalCents);
  const message = document.createElement("p");
  if (tipPercent === 20) {
    message.textContent = "You chose a 20% tip.";
  } else if (tipPercent === 18) {
    message.textContent = "You chose an 18% tip.";
  } else {
    message.textContent = "You chose a 15% tip.";
  }

  const list = document.createElement("ol");
  for (let person = 1; person <= people; person += 1) {
    let share = baseShare;
    if (person <= extraCents) {
      share += 1;
    }
    const item = document.createElement("li");
    item.textContent = "Person " + person + ": " + formatMoney(share);
    list.append(item);
  }
  results.append(summary, message, list);
}

function calculateBill() {
  results.replaceChildren();
  errorMessage.textContent = "";
  billInput.classList.remove("invalid");
  peopleInput.classList.remove("invalid");

  const bill = Number(billInput.value);
  const people = Number(peopleInput.value);
  const tipPercent = Number(tipSelect.value);

  if (billInput.value === "" || !Number.isFinite(bill) || bill <= 0 || bill > 10000) {
    errorMessage.textContent = "Enter a bill greater than $0 and no more than $10,000.";
    billInput.classList.add("invalid");
  } else if (Math.abs(bill * 100 - Math.round(bill * 100)) > 0.000001) {
    errorMessage.textContent = "Use no more than two decimal places for the bill.";
    billInput.classList.add("invalid");
  } else if (peopleInput.value === "" || !Number.isInteger(people) || people < 1 || people > 100) {
    errorMessage.textContent = "Enter a whole number of people from 1 to 100.";
    peopleInput.classList.add("invalid");
  } else {
    const billCents = Math.round(bill * 100);
    showResults(billCents, people, tipPercent);
  }
}

calculateButton.addEventListener("click", calculateBill);
