export class Meal {
  async getMeals() {
    const response = await fetch(
      "https://www.themealdb.com/api/json/v1/1/search.php?s="
    );
    const data = await response.json();
    // console.log(data);
    return data.meals || [];
  }

  async searchByName(name) {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`
    );
    const data = await response.json();
    // console.log("data",data);
    return data.meals || [];
  }

  async searchByLetter(letter) {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`
    );
    const data = await response.json();
    // console.log("data", data);
    return data.meals || [];
  }

  async categories() {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/categories.php`
    );
    const data = await response.json();
    // console.log("data", data);
    return data.categories;
  }

  async getMealsByCategory(category) {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
    );
    const data = await response.json();
    // console.log("data", data.meals);
    return data.meals;
  }

  async getArea() {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/list.php?a=list`
    );
    const data = await response.json();
    // console.log("data", data.meals);
    return data.meals;
  }

  async getMealsByArea(areaName) {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?a=${areaName}`
    );
    const data = await response.json();
    return data.meals;
  }

  async getIngredients() {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/list.php?i=list`
    );
    const data = await response.json();
    // console.log("data", data.meals);
    return data.meals;
  }

  async getMealsByIngredients(ingredient) {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`
    );
    const data = await response.json();
    return data.meals;
  }
}
