function compute_discount() {
let budget = Number(document.getElementById('budget').value);
let price = budget * 0.20

document.getElementById('output').innerHTML = 'The discounted price is ₱ ' + price;
}


