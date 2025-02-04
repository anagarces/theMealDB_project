import { Component, OnInit } from '@angular/core';
import { RecipesService } from '../recipes.service';
import { IMeal } from 'src/app/models/meal';
import { IMeals } from 'src/app/models/meals';

@Component({
  selector: 'app-meals',
  templateUrl: './meals.component.html',
  styleUrls: ['./meals.component.css'],
})
export class MealsComponent implements OnInit {
  //almacen para las recetas por letra seleccionada
  meals: IMeal[] = [];

  constructor(private recipesService: RecipesService) {}

  ngOnInit(): void {}

  //el usuario hace click en la letra
  //se dispara el evento y llama al servicio y nos devuelve el objeto Meals
  //accedemos a la propiedad meals
  //y filtramos el arreglo por letra
  getMealsByLetter(letter: string): void {
    this.recipesService.getMealByLetter(letter).subscribe((data: IMeals) => {
      if (data.meals) {
        //para cada nombre de receta que empieza con la letra "letter"
        this.meals = data.meals.filter((meal) =>
          meal.strMeal.startsWith(letter)
        );
      } else {
        this.meals = [];
      }
    });
  }
}
