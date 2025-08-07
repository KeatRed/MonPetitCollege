import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CollegeService } from '../../services/college.service';
import { Eleve } from '../../models/eleve';
import { Input } from '@angular/core';
@Component({
  selector: 'app-eleves',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Liste des élèves</h2>
<hr />
<h3>Modifier un élève</h3>
<div *ngIf="selectedEleve">
  <form (ngSubmit)="updateEleve()">
    <input [(ngModel)]="selectedEleve.prenom" name="editPrenom" placeholder="Prénom" required />
    <input [(ngModel)]="selectedEleve.nom" name="editNom" placeholder="Nom" required />
    <select [(ngModel)]="selectedEleve.genre" name="editGenre" required>
      <option value="M">M</option>
      <option value="F">F</option>
    </select>
    <select [(ngModel)]="selectedEleve.ClasseId" name="editClasseId" required>
      <option *ngFor="let classe of classes" [value]="classe.id">
        {{ classe.nom }}
      </option>
    </select>
    <button type="submit">Enregistrer</button>
  </form>
</div>
    <ul>
      <li *ngFor="let eleve of eleves" (click)="selectEleve(eleve)">
        {{ eleve.prenom }} {{ eleve.nom }}
        <button (click)="deleteEleve(eleve.id!); $event.stopPropagation()">X</button>
      </li>
    </ul>

    <div *ngIf="selectedEleve">
      <h3>Notes de {{ selectedEleve.prenom }}</h3>
      <ul>
<li *ngFor="let note of notes">
  {{ note.Matiere?.nom || getMatiereName(note.MatiereId) }} : {{ note.valeur }}/20
</li>

      </ul>
      <h4>Ajouter une note</h4>
<form (ngSubmit)="addNote()">
  <select [(ngModel)]="newNote.matiereId" name="matiereId" required>
    <option *ngFor="let matiere of matieres" [value]="matiere.id">{{ matiere.nom }}</option>
  </select>
  <input type="number" [(ngModel)]="newNote.valeur" name="valeur" min="0" max="20" required />
  <button type="submit">+ Ajouter</button>
</form>

<h4>Modifier/Supprimer une note</h4>
<ul>
  <li *ngFor="let note of notes">
 {{ getMatiereName(note.MatiereId) }}

    <input type="number" [(ngModel)]="note.valeur" min="0" max="20" />
    <button (click)="updateNote(note)">Enregistrer</button>
    <button (click)="deleteNote(note.id)">Supprimer</button>
  </li>
</ul>

    </div>

    <hr>

    <h3>Ajouter un élève</h3>
    <form (ngSubmit)="addEleve()">
      <input [(ngModel)]="newEleve.prenom" name="prenom" placeholder="Prénom" required />
      <input [(ngModel)]="newEleve.nom" name="nom" placeholder="Nom" required />
      <select [(ngModel)]="newEleve.genre" name="genre" required>
        <option value="">Genre</option>
        <option value="M">M</option>
        <option value="F">F</option>
      </select>
      <select [(ngModel)]="newEleve.ClasseId" name="classeId" required>
  <option *ngFor="let classe of classes" [value]="classe.id">
    {{ classe.nom }}
  </option>
      </select>
      <button type="submit">Ajouter</button>
    </form>
  `
})
export class ElevesComponent implements OnInit {
  @Input() classeIdFiltre?: number;
  eleves: Eleve[] = [];
  classes: any[] = [];
  notes: any[] = [];
  selectedEleve: Eleve | null = null;

newEleve: Partial<Eleve> = {
  nom: '',
  prenom: '',
  genre: undefined,
  ClasseId: undefined
};


  constructor(private service: CollegeService) {}

ngOnInit() {
  this.service.getEleves().subscribe(data => {
    this.eleves = this.classeIdFiltre ? data.filter(e => e.ClasseId === this.classeIdFiltre) : data;
  });

  this.service.getClasses().subscribe(data => this.classes = data);
  this.service.getMatieres().subscribe(data => this.matieres = data);
}


  selectEleve(eleve: Eleve) {
    this.selectedEleve = eleve;
    this.service.getNotesByEleve(eleve.id!).subscribe(data => this.notes = data);
  }

  addEleve() {
    if (this.newEleve.nom && this.newEleve.prenom && this.newEleve.genre && this.newEleve.ClasseId) {
      this.service.addEleve(this.newEleve as Eleve).subscribe(eleve => {
        this.eleves.push(eleve);
        this.newEleve = { nom: '', prenom: '',   genre: undefined, ClasseId: undefined };
      });
    }
  }
updateEleve() {
  if (this.selectedEleve) {
    this.service.updateEleve(this.selectedEleve).subscribe(() => {
      const index = this.eleves.findIndex(e => e.id === this.selectedEleve?.id);
      if (index > -1) {
        this.eleves[index] = { ...this.selectedEleve! };
      }
      alert("Élève modifié !");
    });
  }
}

  deleteEleve(id: number) {
    this.service.deleteEleve(id).subscribe(() => {
      this.eleves = this.eleves.filter(e => e.id !== id);
      if (this.selectedEleve?.id === id) this.selectedEleve = null;
    });
  }

  matieres: any[] = [];

newNote = {
  valeur: 0,
  matiereId: undefined as number | undefined
};

getMatiereName(id: number): string {
  const matiere = this.matieres.find(m => m.id === id);
  return matiere ? matiere.nom : 'Inconnue';
}
addNote() {
  if (this.selectedEleve && this.newNote.matiereId != null) {
    const noteToAdd = {
      valeur: this.newNote.valeur,
      EleveId: this.selectedEleve.id,
      MatiereId: this.newNote.matiereId
    };

    this.service.addNote(noteToAdd).subscribe(() => {
      // Recharger les notes
      this.service.getNotesByEleve(this.selectedEleve!.id!).subscribe(data => {
        this.notes = data;
      });

      // Reset 
      this.newNote = { valeur: 0, matiereId: undefined };
    });
  }
}


updateNote(note: any) {
  this.service.updateNote(note).subscribe({
    next: () => {
      alert('Note mise à jour ');
    },
    error: () => {
      alert(' Erreur lors de la mise à jour');
    }
  });
}


deleteNote(id: number) {
    this.service.deleteNote(id).subscribe({
      next: () => {
        this.notes = this.notes.filter(n => n.id !== id);
      },
      error: () => {
        alert(' Erreur lors de la suppression');
      }
    });
  
}


}
