import { Component, signal } from '@angular/core';

import { ClasseComponent } from '../app/components/classe/classe';
import { ProfesseursComponent } from "./components/professeurs/professeurs";
//import { NotesComponent } from './components/notes.component';


// Importing the main App component
@Component({
  
  selector: 'app-root',
  standalone: true,
  imports: [ ClasseComponent, ProfesseursComponent],
  template: `

<app-classe></app-classe>
<app-professeurs></app-professeurs>

  `
})
export class App {

}
