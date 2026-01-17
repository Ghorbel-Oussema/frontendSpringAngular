import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {
  FormateurApiService,
  CoursDto,
  EtudiantMeDto,
  GroupeNotesDto,
  NoteDto,
  NoteUpsertDto
} from 'src/app/core/services/formateur-api.service';

type StudentRow = {
  matricule: string;
  nom?: string;
  prenom?: string;
  valeur?: number | null;
};
@Component({
  selector: 'app-notes-page',
  templateUrl: './notes-page.component.html',
  styleUrls: ['./notes-page.component.css']
})
export class NotesPageComponent implements OnInit {
  cours: CoursDto[] = [];
  coursCode?: string;

  groupes: GroupeNotesDto[] = [];
  groupeId?: number;

  students: StudentRow[] = [];
  loading = false;

  constructor(
    private api: FormateurApiService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.api.myCours().subscribe({ next: (d) => (this.cours = d) });

    const qc = this.route.snapshot.queryParamMap.get('coursCode');
    if (qc) {
      this.coursCode = qc;
      this.loadGroupes();
    }
  }

  onCoursChange(): void {
    this.groupeId = undefined;
    this.students = [];
    if (this.coursCode) this.loadGroupes();
    else this.groupes = [];
  }

  loadGroupes(): void {
    if (!this.coursCode) return;
    this.api.groupesNotes(this.coursCode).subscribe({
      next: (g) => (this.groupes = g),
      error: (e) => console.error(e)
    });
  }

onGroupeChange(): void {
  this.students = [];
  if (!this.coursCode || !this.groupeId) return;

  this.loading = true;

  this.api.studentsOfGroupForCours(this.coursCode, this.groupeId).subscribe({
    next: (etu) => {
      this.api.notesByCoursAndGroupe(this.coursCode!, this.groupeId!).subscribe({
        next: (notes) => {

          // ✅ map matricule -> valeur
          const noteMap = new Map<string, number>();
          notes.forEach(n => {
            if (n.etudiantMatricule) {
              noteMap.set(n.etudiantMatricule, n.valeur);
            }
          });

          // ✅ remplir valeur si existe sinon null
          this.students = etu.map(e => ({
            matricule: e.matricule,
            nom: e.nom,
            prenom: e.prenom,
            valeur: noteMap.has(e.matricule) ? noteMap.get(e.matricule)! : null
          }));

          this.loading = false;
        },
        error: (e) => { console.error(e); this.loading = false; }
      });
    },
    error: (e) => { console.error(e); this.loading = false; }
  });
}


  saveOne(row: StudentRow): void {
    if (!this.coursCode) return;
if (row.valeur == null) return; // ne sauvegarde pas si vide

    const body: NoteUpsertDto = {
      etudiantMatricule: row.matricule,
      coursCode: this.coursCode,
      valeur: row.valeur ?? 0
    };

    this.api.upsertNote(body).subscribe({
      next: () => {},
      error: (e) => console.error(e)
    });
  }

  saveAll(): void {
    this.students.forEach(s => this.saveOne(s));
  }

  downloadPdf(): void {
    if (!this.coursCode || !this.groupeId) return;

    this.api.notesPdf(this.coursCode, this.groupeId).subscribe({
      next: (blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `notes_${this.coursCode}_groupe_${this.groupeId}.pdf`;
        a.click();
        window.URL.revokeObjectURL(url);
      },
      error: (e) => console.error(e)
    });
  }
}
