import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CollegeService } from '../../services/college.service';
import { Eleve } from '../../models/eleve';   
import { ElevesComponent } from '../eleves/eleves';


@Component({
  selector: 'app-classe',
  standalone: true,
  imports: [CommonModule, ElevesComponent],
  template: `
    <h2>Élèves par classe</h2>
    <div *ngFor="let classe of classes">
      <h3 (click)="toggleClasse(classe.id)" style="color: brown;">
        {{ classe.nom }} <-----
      </h3>
      <div *ngIf="classeAffichee === classe.id">
        <app-eleves [classeIdFiltre]="classe.id" />
      </div>
    </div>
  `
})
export class ClasseComponent implements OnInit {
  classes: any[] = [];
  classeAffichee: number | null = null;

  constructor(private service: CollegeService) {}

  ngOnInit() {
    this.service.getClasses().subscribe(data => this.classes = data);
  }

  toggleClasse(id: number) {
    this.classeAffichee = this.classeAffichee === id ? null : id;
  }
}

