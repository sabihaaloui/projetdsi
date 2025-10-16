import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EtudiantComponent } from './etudiant/etudiant.component';
import { StatistiqueComponent } from './statistique/statistique.component';
import { EnseignantComponent } from './enseignant/enseignant.component';
import { UserComponent } from './user/user.component';

const routes: Routes = [
  { path: '', component: UserComponent },
  { path: 'etudiant', component: EtudiantComponent },
  { path: 'enseignant', component: EnseignantComponent },
  { path: 'statistique', component: StatistiqueComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
