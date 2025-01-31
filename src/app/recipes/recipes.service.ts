import { HttpClient} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { IMeals } from '../models/meals';

@Injectable({
  providedIn: 'root'
})
export class RecipesService {

  constructor(
    private http: HttpClient) {}

  //devuelve receta aleatoria
  getRandomMeal(): Observable<IMeals>{
    const url = 'https://www.themealdb.com/api/json/v1/1/random.php';
    return this.http.get<IMeals>(url);
  }

  //devuelve una receta por id
  getMealById(id: string): Observable<IMeals>{
    const url = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`;
      return this.http.get<IMeals>(url);
  }

  //devuelve una receta por letra
  getMealByLetter(letter: string): Observable<IMeals>{
    const url = `https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`;
    return this.http.get<IMeals>(url);
  }

}
