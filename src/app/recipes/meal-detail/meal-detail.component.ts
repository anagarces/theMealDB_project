import { Component, OnInit } from '@angular/core';
import { RecipesService } from '../recipes.service';
import { ActivatedRoute } from '@angular/router';
import { IMeals } from 'src/app/models/meals';
import { IMeal } from 'src/app/models/meal';

@Component({
  selector: 'app-meal-detail',
  templateUrl: './meal-detail.component.html',
  styleUrls: ['./meal-detail.component.css'],
})
export class MealDetailComponent implements OnInit {
  meal!: IMeal;
  mealId!: string;
  ingredients!: string[];

  constructor(
    private recipesService: RecipesService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    //tomamos el parametro de la url
    this.mealId = this.route.snapshot.params['id'];

    //utilizamos este parametro para enviarla al servicio y consultar la receta con este id
    if (this.mealId) {
      this.recipesService.getMealById(this.mealId).subscribe((data: IMeals) => {
        if (data.meals && data.meals.length > 0){
          this.meal = data.meals[0];
        this.ingredients = this.extractIngredients(this.meal);
        }
        
      });
    }
  }


  //obtenemos los ingredientes filtrados
  extractIngredients(meal: any): string[] {
    const ingredients: string[] = [];

    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];

      if (ingredient && ingredient.trim()) {
        ingredients.push(`• ${ingredient} - ${measure}`);
      }
    }

    return ingredients;
  }
}
