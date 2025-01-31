import { Component, OnInit } from '@angular/core';
import { IMeal } from 'src/app/models/meal';
import { RecipesService } from '../recipes.service';
import { Router } from '@angular/router';
import { IMeals } from 'src/app/models/meals';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnInit {


  meal!: IMeal;

  constructor(private recipesService: RecipesService, private router: Router) {}

  ngOnInit(): void {
    this.recipesService.getRandomMeal().subscribe((data: IMeals) => {
      //el servicio trae un objeto con propiedad meals[]
      //asignamos el primer plato en la propiedad del componente
      this.meal = data.meals[0];
    });
} 
  }

