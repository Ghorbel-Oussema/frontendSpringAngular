import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CoursDetailsDto, EtudiantApiService } from 'src/app/core/services/etudiant-api.service';

@Component({
  selector: 'app-cours-details',
  templateUrl: './cours-details.component.html',
  styleUrls: ['./cours-details.component.css']
})
export class CoursDetailsComponent implements OnInit {

  code!: string;
  cours?: CoursDetailsDto;

  constructor(private route: ActivatedRoute, private api: EtudiantApiService) {}

  ngOnInit(): void {
    this.code = this.route.snapshot.paramMap.get('code')!;
    this.api.coursDetails(this.code).subscribe({
      next: (data) => this.cours = data,
      error: (err) => console.error(err)
    });
  }
}
