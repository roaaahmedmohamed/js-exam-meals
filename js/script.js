import { Meal } from "./meal.js";
import { UI } from "./UI.js";
import { FormValidator } from "./validation.js";

// ============================Declarations======================================

const closeIcon = document.querySelector("#closeIcon");
const navTab = document.querySelector(".nav-tab");
const navLinks = document.querySelectorAll(".links ul li");
const navHeader = document.querySelector(".nav-header");

const sourceBtn = document.querySelector("#sourceBtn");
const youtubeBtn = document.querySelector("#youtubeBtn");

const searchSection = document.querySelector("#search");
const searchBtn = document.querySelector("#searchBtn");
const nameSearch = document.querySelector("#nameSearch");
const letterSearch = document.querySelector("#letterSearch");

const categoriesSection = document.querySelector("#categories");
const categoryBtn = document.querySelector("#categoryBtn");

const areaSection = document.querySelector("#area");
const areaBtn = document.querySelector("#areaBtn");

const ingredientsSection = document.querySelector("#ingredients");
const ingredientsBtn = document.querySelector("#ingredientsBtn");

const contactSection = document.querySelector("#contact_us");
const contactBtn = document.querySelector("#contactBtn");

// ============================Instances========================================

const ui = new UI();
const meal = new Meal();

// ============================Nav Functions====================================

function openNav() {
  navTab.classList.add("open");
  navHeader.classList.add("shifted");
  closeIcon.classList.remove("fa-bars");
  closeIcon.classList.add("fa-x");

  navLinks.forEach((li, index) => {
    li.classList.remove("hide");
    setTimeout(() => li.classList.add("show"), index * 100);
  });
}

function closeNav() {
  navTab.classList.remove("open");
  navHeader.classList.remove("shifted");
  closeIcon.classList.remove("fa-x");
  closeIcon.classList.add("fa-bars");

  navLinks.forEach((li, index) => {
    li.classList.remove("show");
    setTimeout(() => li.classList.add("hide"), index * 100);
  });
}

// Toggle nav on icon click
closeIcon.addEventListener("click", () => {
  if (navTab.classList.contains("open")) {
    closeNav();
  } else {
    openNav();
  }
});

// ============================Helper Functions=================================

function hideAllSections() {
  const sections = [
    "#cardsPage",
    "#search",
    "#categories",
    "#area",
    "#ingredients",
    "#contact_us",
    "#detailsPage",
  ];
  sections.forEach((sec) =>
    document.querySelector(sec).classList.add("d-none")
  );
}

// ============================Page Events======================================

// Search
searchBtn.addEventListener("click", (e) => {
  e.preventDefault();
  hideAllSections();
  searchSection.classList.remove("d-none");
  closeNav();
  document
    .querySelectorAll("#mealesContainer")
    .forEach((c) => (c.innerHTML = ""));
});

// Search By Name
nameSearch.addEventListener("input", async () => {
  const value = nameSearch.value.trim();  //for space (trim())
  const container = document.querySelector("#mealesContainer");
  ui.showSpinner(container);

  if (value !== "") {
    const meals = await meal.searchByName(value);
    ui.displayMeals(meals);
  } else {
    const allMeals = await meal.getMeals();
    ui.displayMeals(allMeals);
  }
  ui.hideSpinner(container);
});

// Search By First Letter
letterSearch.addEventListener("input", async () => {
  let letter = letterSearch.value.trim();
  if (letter.length > 1) {
    letter = letter[0];
    letterSearch.value = letter;
  }

  const container = document.querySelector("#mealesContainer");
  ui.showSpinner(container);

  if (letter !== "") {
    const meals = await meal.searchByLetter(letter);
    ui.displayMeals(meals);
  } else {
    const meals = await meal.searchByLetter("a");
    ui.displayMeals(meals);
  }

  ui.hideSpinner(container);
});

// Categories
categoryBtn.addEventListener("click", async (e) => {
  e.preventDefault();
  hideAllSections();
  categoriesSection.classList.remove("d-none");
  closeNav();

  const container = document.querySelector("#categoriesContainer");
  ui.showSpinner(container);

  const category = await meal.categories();
  ui.displayCategories(category);

  ui.hideSpinner(container);
});

// Area
areaBtn.addEventListener("click", async (e) => {
  e.preventDefault();
  hideAllSections();
  areaSection.classList.remove("d-none");
  closeNav();

  const container = document.querySelector("#areaContainer");
  ui.showSpinner(container);

  const area = await meal.getArea();
  ui.displayAreas(area);

  ui.hideSpinner(container);
});

// Ingredients
ingredientsBtn.addEventListener("click", async (e) => {
  e.preventDefault();
  hideAllSections();
  ingredientsSection.classList.remove("d-none");
  closeNav();

  const container = document.querySelector("#ingredientsContainer");
  ui.showSpinner(container);

  const ingredients = await meal.getIngredients();
  const first20Ingredients = ingredients.slice(0, 20);
  ui.displayIngredients(first20Ingredients);

  ui.hideSpinner(container);
});

// Contact
contactBtn.addEventListener("click", (e) => {
  e.preventDefault();
  hideAllSections();
  contactSection.classList.remove("d-none");
  closeNav();

  new FormValidator();
});

// ============================Initial Load====================================

// The first thing we do when we enter the website

(async function init() {
  hideAllSections();
  document.querySelector("#cardsPage").classList.remove("d-none"); // display cards page
  closeNav(); // close navbar
  const container = document.querySelector("#mealesContainer");
  ui.showSpinner(container);

  const meals = await meal.getMeals();
  ui.displayMeals(meals);

  ui.hideSpinner(container);
})();
