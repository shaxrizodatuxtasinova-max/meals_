const box = document.querySelector(".main");
const footer = document.querySelector(".footers");
const input = document.querySelector("input");
const btn = document.querySelector(".searchbtn");

function renderMeals(data) {
    box.innerHTML = "";

    if (!data.meals) {
        box.innerHTML = "<p>Natija topilmadi</p>";
        return;
    }

    data.meals.forEach(meal => {
        box.innerHTML += `
      <div class="card">
        <div class="card-image">
          <img src="${meal.strMealThumb}">
          <span class="card-title">${meal.strMeal.slice(0, 20)}</span>
        </div>
        <div class="card-content">
          <p>${meal.strInstructions.slice(0, 100)}...</p>
        </div>
        <div class="card-action">
          <a href="${meal.strYoutube}" target="_blank">Watch Recipe</a>
        </div>
      </div>
    `;
    });
}

function getData(letter) {
    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`)
        .then(res => res.json())
        .then(data => renderMeals(data))
        .catch(err => console.log(err));
}

window.addEventListener("DOMContentLoaded", () => {
    getData("a");
});

btn.addEventListener("click", () => {
    const value = input.value.trim();
    if (value === "") return;
    getData(value);
});

function getYear() {
    const year = new Date().getFullYear();
    footer.textContent = `${year} © Copyright`;
}
getYear();
