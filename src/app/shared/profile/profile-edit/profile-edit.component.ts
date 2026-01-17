import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProfileService } from 'src/app/core/services/profile.service';
import { SpecialiteService } from 'src/app/core/services/specialite.service';

@Component({
  selector: 'app-profile-edit',
  templateUrl: './profile-edit.component.html',
  styleUrls: ['./profile-edit.component.css']
})
export class ProfileEditComponent implements OnInit {

  form: any = {};
  isEtudiant = false;
  isFormateur = false;
  specialites: any[] = [];

  constructor(
    private profileService: ProfileService,
    private specialiteService: SpecialiteService,
    private router: Router
  ) {}

ngOnInit() {
  this.profileService.getProfile().subscribe(res => {

    // champs communs
    this.form.nom = res.nom;
    this.form.prenom = res.prenom;
    this.form.specialiteId = res.specialiteId;

    // rôle (FLAT)
    this.isEtudiant = res.role === 'ROLE_ETUDIANT';
    this.isFormateur = res.role === 'ROLE_FORMATEUR';

    // charger spécialités si formateur
    if (this.isFormateur) {
      this.specialiteService.findAll().subscribe(data => {
        this.specialites = data;
      });
    }
  });
}


  save() {
    this.profileService.updateProfile(this.form).subscribe(() => {
      this.router.navigate(['/profile']);
    });
  }

  cancel() {
    this.router.navigate(['/profile']);
  }
}
