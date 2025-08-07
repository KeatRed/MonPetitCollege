import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CollegeService } from '../../services/college.service';

@Component({
  selector: 'app-professeurs',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Professeurs par matière</h2>
    <div *ngFor="let matiere of matieres">
      <h3>{{ matiere.nom }}</h3>
      <ul>
        <li *ngFor="let prof of matiere.Professeurs">
          {{ prof.prenom }} {{ prof.nom }} ({{ prof.genre }})
        </li>
      </ul>
      <hr />
    </div>
  `
})
export class ProfesseursComponent implements OnInit {
  matieres: any[] = [];

  constructor(private service: CollegeService) {}

  ngOnInit() {
    this.service.getProfsParMatiere().subscribe(data => this.matieres = data);
  }
}
