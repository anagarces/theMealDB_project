import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutComponent } from './recipes/about/about.component';
import { HomeComponent } from './recipes/home/home.component';
import { ContactComponent } from './recipes/contact/contact.component';
import { MealsComponent } from './recipes/meals/meals.component';
import { MealDetailComponent } from './recipes/meal-detail/meal-detail.component';

const routes: Routes = [
{path: '', component: HomeComponent},
{path: 'meal/:id', component: MealDetailComponent},
{path: 'about', component: AboutComponent},
{path: 'contact', component: ContactComponent},
{path: 'meals', component: MealsComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
