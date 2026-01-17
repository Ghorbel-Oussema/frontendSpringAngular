import { Component, OnInit } from '@angular/core';
import { EtudiantApiService, NoteDto } from 'src/app/core/services/etudiant-api.service';

@Component({
  selector: 'app-notes',
  templateUrl: './notes.component.html',
  styleUrls: ['./notes.component.css']
})
export class NotesComponent implements OnInit {
  notes: NoteDto[] = [];
  loading = true;

  constructor(private api: EtudiantApiService) {}

  ngOnInit(): void {
    this.api.myNotes().subscribe({
      next: (data) => { this.notes = data; this.loading = false; },
      error: (err) => { console.error(err); this.loading = false; }
    });
  }
}
