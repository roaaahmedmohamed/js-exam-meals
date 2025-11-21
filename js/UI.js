import { Meal } from "./meal.js";
const meal = new Meal();

export class UI {
  // show spinner
  showSpinner(container) {
    container.querySelector(".spinner")?.classList.remove("d-none");
  }

  // hide spinner
  hideSpinner(container) {
    container.querySelector(".spinner")?.classList.add("d-none");
  }

  // display all meals
  displayMeals(meals) {
    // Select all containers where meals will be displayed
    const containers = document.querySelectorAll("#mealesContainer");

    // Clear each container and show a loading spinner
    containers.forEach((container) => {
      container.innerHTML = "";
      this.showSpinner(container);
    });

    // If there are no meals, show a "No meals found" message and hide spinner
    if (!meals || meals.length == 0) {
      containers.forEach((container) => {
        this.hideSpinner(container);
        container.innerHTML =
          "<p class='text-white d-flex justify-content-center'>No meals found.</p>";
      });
      return; // Stop execution if no meals are available
    }

    // Loop through each container to display meals
    containers.forEach((container) => {
      const row = document.createElement("div");
      row.className = "row g-4";

      // Loop through each meal item and create its card
      meals.forEach((mealItem) => {
        const div = document.createElement("div");
        div.className = "col-md-3";

        const layout = document.createElement("div");
        layout.className = "layout rounded-2";

        // Set the inner HTML for the card: image + overlay text
        layout.innerHTML = `
        <img src="${mealItem.strMealThumb}" class="w-100 rounded-2">
        <div class="overlay-text">${mealItem.strMeal}</div>
      `;

        // Add click event to show meal details
        layout.addEventListener("click", () => {
          // Hide other pages and show details page
          document.querySelector("#cardsPage").classList.add("d-none");
          document.querySelector("#search").classList.add("d-none");
          document.querySelector("#detailsPage").classList.remove("d-none");

          // Populate details page with meal info
          document.querySelector("#detailImg").src = mealItem.strMealThumb;
          document.querySelector("#detailTitle").textContent = mealItem.strMeal;
          document.querySelector("#detail_p").textContent =
            mealItem.strInstructions;

          // Display meal area and category
          document.querySelector(
            "#detailArea"
          ).innerHTML = `<span>Area : </span>${mealItem.strArea}`;
          document.querySelector(
            "#detailCategory"
          ).innerHTML = `<span>Category : </span>${mealItem.strCategory}`;

          // Display ingredients and measures
          const detailRecipes = document.querySelector("#detailRecipes");
          detailRecipes.innerHTML = ""; // Clear previous list
          for (let i = 1; i <= 20; i++) {
            const ingredient = mealItem[`strIngredient${i}`];
            const measure = mealItem[`strMeasure${i}`];
            if (ingredient && ingredient.trim() !== "") {
              const li = document.createElement("li");
              li.innerHTML = `<span class="badge bg-info-subtle text-body m-1 p-2">${measure} ${ingredient}</span>`;
              detailRecipes.appendChild(li);
            }
          }

          // Set buttons to open source or YouTube link
          sourceBtn.addEventListener("click", () => {
            window.open(mealItem.strSource);
          });
          youtubeBtn.addEventListener("click", () => {
            window.open(mealItem.strYoutube);
          });
        });

        
        div.appendChild(layout);
        row.appendChild(div);
      });

      
      container.appendChild(row);
      this.hideSpinner(container);
    });
  }

  // display categories
  displayCategories(category) {
    // Select the container where categories will be displayed
    const container = document.querySelector("#categoriesContainer");
    container.innerHTML = ""; // Clear any previous content
    this.showSpinner(container); 

    
    const row = document.createElement("div");
    row.className = "row g-4"; 

    // If there are no categories, show a message and hide spinner
    if (!category || category.length == 0) {
      container.innerHTML =
        "<p class='text-white d-flex justify-content-center'>No categories found.</p>";
      this.hideSpinner(container);
      return; // Stop execution if no categories are available
    }

    // Loop through each category to create a card
    category.forEach((cat) => {
      const col = document.createElement("div");
      col.className = "col-md-3 position-relative overflow-hidden meal";
      

      
      col.innerHTML = `<img src="${
        cat.strCategoryThumb
      }" alt="" class="w-100 rounded-2">
          
          <div class="overlay position-absolute text-center text-black p-2 rounded-2">
            <h3>${cat.strCategory}</h3>
            <p>${cat.strCategoryDescription.substring(0, 135)}</p>
          </div>`;

      row.appendChild(col); 

      // Add click event to show meals of the clicked category
      col.addEventListener("click", async () => {
        
        document.querySelector("#categories").classList.add("d-none");
        document.querySelector("#cardsPage").classList.remove("d-none");

        // Fetch meals of the selected category 
        let mealsByCat = await meal.getMealsByCategory(cat.strCategory);
        mealsByCat = mealsByCat.slice(0, 20);  //display the first 20
        this.displayMeals(mealsByCat); 
      });
    });

    // Append the row of category cards to the container and hide spinner
    container.appendChild(row);
    this.hideSpinner(container);
  }

  // display areas
  displayAreas(area) {
    // Select the container where areas will be displayed
    const container = document.querySelector("#areaContainer");
    container.innerHTML = ""; // Clear any previous content
    this.showSpinner(container); 

    // Create a Bootstrap row to hold area cards
    const row = document.createElement("div");
    row.className = "row g-4"; 

    // Loop through each area to create a card
    area.forEach((singleArea) => {
      const col = document.createElement("div");
      col.className = "col-md-3 text-center area";
      

      
      col.innerHTML = `<i class="fa-solid fa-house-laptop fa-4x"></i>
      <h3>${singleArea.strArea}</h3>`;

      row.appendChild(col); 

      // Add click event to show meals from the selected area
      col.addEventListener("click", async () => {
        
        document.querySelector("#area").classList.add("d-none");
        document.querySelector("#cardsPage").classList.remove("d-none");

        // Fetch meals from the selected area 
        let mealsByArea = await meal.getMealsByArea(singleArea.strArea);
        mealsByArea = mealsByArea.slice(0, 20); //display the first 20
        this.displayMeals(mealsByArea); 
      });
    });

    container.appendChild(row);
    this.hideSpinner(container);
  }

  // display ingredients
  displayIngredients(ingredients) {
    // Select the container where ingredients will be displayed
    const container = document.querySelector("#ingredientsContainer");
    container.innerHTML = ""; // Clear any previous content
    this.showSpinner(container); 

    const row = document.createElement("div");
    row.className = "row g-4"; 

    // Loop through each ingredient to create a card
    ingredients.forEach((singleIngredient) => {
      const col = document.createElement("div");
      col.className = "col-md-3 text-center ingredients";
      

     
      col.innerHTML = `<i class="fa-solid fa-drumstick-bite fa-4x"></i>
          <h3>${singleIngredient.strIngredient}</h3>
          <p>${singleIngredient.strDescription?.substring(0, 135)}</p>`;

      row.appendChild(col); 

      // Add click event to show meals that use this ingredient
      col.addEventListener("click", async () => {
        
        document.querySelector("#ingredients").classList.add("d-none");
        document.querySelector("#cardsPage").classList.remove("d-none");

        // Fetch meals by selected ingredient 
        const mealsByIngredient = await meal.getMealsByIngredients(
          singleIngredient.strIngredient
        );
        const first20Meals = mealsByIngredient
          ? mealsByIngredient.slice(0, 20) //display the first 20
          : [];
        this.displayMeals(first20Meals); 
      });
    });

    
    container.appendChild(row);
    this.hideSpinner(container);
  }
}
