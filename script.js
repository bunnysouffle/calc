document.getElementById("calculate").addEventListener("click", function () {
  const pulls = parseInt(document.getElementById("pulls").value, 10);
  if (isNaN(pulls) || pulls < 1) {
    document.getElementById("results").innerHTML = "<strong>Please enter a valid number of wishes.</strong>";
    return;
  }

  const base_rate = 0.006;
  let prob = 1 - Math.pow(1 - base_rate, pulls);
  prob = (prob * 100).toFixed(2);

  document.getElementById("results").innerHTML = `<strong>Chance of getting a 5-star: ${prob}%</strong>`;
});
