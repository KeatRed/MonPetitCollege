import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Eleve } from '../models/eleve';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CollegeService {
  private url = 'http://localhost:3000'; 

  constructor(private http: HttpClient) {}
// Récupération de la liste des élèves
  getEleves(): Observable<Eleve[]> {
    return this.http.get<Eleve[]>(`${this.url}/eleves`);
  }
// Récupération des professeurs par matière
getNotesByEleve(id: number) {
  return this.http.get<any[]>(`${this.url}/notes?EleveId=${id}`);
}

// Récupération des classes
  addEleve(eleve: Eleve): Observable<Eleve> {
    return this.http.post<Eleve>(`${this.url}/eleves`, eleve);
  }
  updateEleve(eleve: Eleve) {
    return this.http.put(`${this.url}/eleves/${eleve.id}`, eleve);
  }
getClasses() {
  return this.http.get<any[]>(`${this.url}/classes`);
}
// Récupération des matières
  getElevesByClasse(classeId: number) {
    return this.http.get<any[]>(`${this.url}/eleves?ClasseId=${classeId}`);
}
  deleteEleve(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/eleves/${id}`);
  }

getMatieres() {
  return this.http.get<any[]>(`${this.url}/matieres`);
}

// Récupération des notes
addNote(note: any) {
  return this.http.post<any>(`${this.url}/notes`, note);
}

updateNote(note: any) {
  return this.http.put<any>(`${this.url}/notes/${note.id}`, note);
}
// Récupération des notes par élève
deleteNote(id: number) {
  return this.http.delete<any>(`${this.url}/notes/${id}`);
}
// Récupération des professeurs par matière
getProfsParMatiere() {
  return this.http.get<any[]>('http://localhost:3000/matieres/profs');
}


}
