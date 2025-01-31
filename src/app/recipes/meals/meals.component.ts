import { Component, OnInit } from '@angular/core';
import { RecipesService } from '../recipes.service';

@Component({
  selector: 'app-meals',
  templateUrl: './meals.component.html',
  styleUrls: ['./meals.component.css']
})
export class MealsComponent implements OnInit {
  mealLetter!: string;

  constructor(
    private recipesService: RecipesService){}

  ngOnInit(): void {
   
  }

}
