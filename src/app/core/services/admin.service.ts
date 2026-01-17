import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
}
export interface DashboardResponse {
  stats: Record<string, number>;
  coursParFormateur: any[];
  etudiantsParGroupe: any[];
  coursParSpecialite: any[];
}
export interface SeanceDetails {
  id: number;
  date: string;        // "2026-01-17"
  heureDebut: string;  // "08:30:00" ou "08:30"
  heureFin: string;

  cours?: { code: string; titre?: string };
  salle?: { id: number; nom: string; capacite?: number };
  groupe?: { id: number; nom: string };
}

export interface User {
  id: number;
  email: string;
  enabled: boolean;
  role?: { name?: string };
}

export interface Cours {
  code: string;
  titre?: string;
  // ajoute les champs réels de ton entity
}

export interface Etudiant {
  matricule: string;
  nom?: string;
  prenom?: string;
  groupe?: any;
}

export interface Groupe {
  id: number;
  nom?: string;
}

export interface Formateur {
  id: number;
  nom?: string;
  specialite?: any;
}

export interface Specialite {
  id: number;
  nom?: string;
}
export interface Groupe { id: number; nom?: string; }
export interface Note { id: number; valeur?: number; etudiant?: any; cours?: any; }
export interface Salle { id: number; nom?: string; capacite?: number; }
export interface Seance {
  id: number;
  date?: string;
  heureDebut?: string;
  heureFin?: string;
  cours?: any;
  salle?: any;
  groupe?: any;
}
export interface Specialite { id: number; nom?: string; }

export interface SeanceUpsertRequest {
  date: string;        // "2026-01-17"
  heureDebut: string;  // "08:30"
  heureFin: string;    // "10:00"
  coursCode?: string | null;
  salleId?: number | null;
  groupeId?: number | null;
}


@Injectable({ providedIn: 'root' })
export class AdminService {
  private base = 'http://localhost:8080/api/admin';

  constructor(private http: HttpClient) {}

  // ---------------- DASHBOARD ----------------
  getDashboard(): Observable<any> {
    return this.http.get(`${this.base}/dashboard`);
  }

  // ---------------- USERS ----------------
  getUsers(page = 0, size = 6): Observable<PageResponse<User>> {
    return this.http.get<PageResponse<User>>(`${this.base}/users?page=${page}&size=${size}`);
  }

  toggleUser(id: number): Observable<void> {
    return this.http.patch<void>(`${this.base}/users/${id}/toggle`, {});
  }

  // ---------------- COURS ----------------
  getCours(keyword = '', page = 0, size = 5): Observable<PageResponse<Cours>> {
    return this.http.get<PageResponse<Cours>>(
      `${this.base}/cours?keyword=${encodeURIComponent(keyword)}&page=${page}&size=${size}`
    );
  }

  getCoursOne(code: string): Observable<Cours> {
    return this.http.get<Cours>(`${this.base}/cours/${code}`);
  }

  createCours(c: Cours): Observable<Cours> {
    return this.http.post<Cours>(`${this.base}/cours`, c);
  }

  updateCours(code: string, c: Cours): Observable<Cours> {
    return this.http.put<Cours>(`${this.base}/cours/${code}`, c);
  }

  deleteCours(code: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/cours/${code}`);
  }

  // ---------------- ETUDIANTS ----------------
  // backend renvoie { etudiants: Page<Etudiant>, keyword, groupes }
  getEtudiants(keyword = '', page = 0, size = 5): Observable<any> {
    return this.http.get<any>(
      `${this.base}/etudiants?keyword=${encodeURIComponent(keyword)}&page=${page}&size=${size}`
    );
  }

  getEtudiantOne(matricule: string): Observable<Etudiant> {
    return this.http.get<Etudiant>(`${this.base}/etudiants/${matricule}`);
  }

  createEtudiant(e: Etudiant): Observable<Etudiant> {
    return this.http.post<Etudiant>(`${this.base}/etudiants`, e);
  }

  updateEtudiant(matricule: string, body: { nom: string; prenom?: string; groupeId?: number | null }): Observable<Etudiant> {
    return this.http.put<Etudiant>(`${this.base}/etudiants/${matricule}`, body);
  }

  deleteEtudiant(matricule: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/etudiants/${matricule}`);
  }

  getGroupes(): Observable<Groupe[]> {
    return this.http.get<Groupe[]>(`${this.base}/etudiants/groupes`);
  }

  // ---------------- FORMATEURS ----------------
  // backend renvoie { formateurs: Page<Formateur>, specialites, keyword }
  getFormateurs(keyword = '', page = 0, size = 5): Observable<any> {
    return this.http.get<any>(
      `${this.base}/formateurs?keyword=${encodeURIComponent(keyword)}&page=${page}&size=${size}`
    );
  }

  getFormateurOne(id: number): Observable<any> {
    return this.http.get<any>(`${this.base}/formateurs/${id}`);
  }

  createFormateur(f: Formateur): Observable<Formateur> {
    return this.http.post<Formateur>(`${this.base}/formateurs`, f);
  }

  updateFormateur(id: number, f: Formateur): Observable<Formateur> {
    return this.http.put<Formateur>(`${this.base}/formateurs/${id}`, f);
  }

  deleteFormateur(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/formateurs/${id}`);
  }

  getSpecialites(): Observable<Specialite[]> {
    return this.http.get<Specialite[]>(`${this.base}/formateurs/specialites`);
  }
  // ---------------- GROUPES ----------------
getGroupesPage(keyword = '', page = 0, size = 5): Observable<PageResponse<Groupe>> {
  return this.http.get<PageResponse<Groupe>>(
    `${this.base}/groupes?keyword=${encodeURIComponent(keyword)}&page=${page}&size=${size}`
  );
}
getGroupeOne(id: number): Observable<Groupe> {
  return this.http.get<Groupe>(`${this.base}/groupes/${id}`);
}
createGroupe(g: Partial<Groupe>): Observable<Groupe> {
  return this.http.post<Groupe>(`${this.base}/groupes`, g);
}
updateGroupe(id: number, g: Partial<Groupe>): Observable<Groupe> {
  return this.http.put<Groupe>(`${this.base}/groupes/${id}`, g);
}
deleteGroupe(id: number): Observable<void> {
  return this.http.delete<void>(`${this.base}/groupes/${id}`);
}

// ---------------- SPECIALITES ----------------
getSpecialitesPage(keyword = '', page = 0, size = 5): Observable<PageResponse<Specialite>> {
  return this.http.get<PageResponse<Specialite>>(
    `${this.base}/specialites?keyword=${encodeURIComponent(keyword)}&page=${page}&size=${size}`
  );
}
createSpecialite(s: Partial<Specialite>): Observable<Specialite> {
  return this.http.post<Specialite>(`${this.base}/specialites`, s);
}
updateSpecialite(id: number, s: Partial<Specialite>): Observable<Specialite> {
  return this.http.put<Specialite>(`${this.base}/specialites/${id}`, s);
}
deleteSpecialite(id: number): Observable<void> {
  return this.http.delete<void>(`${this.base}/specialites/${id}`);
}

// ---------------- SALLES ----------------
getSallesPage(keyword = '', page = 0, size = 5): Observable<PageResponse<Salle>> {
  const k = keyword ? `&keyword=${encodeURIComponent(keyword)}` : '';
  return this.http.get<PageResponse<Salle>>(`${this.base}/salles?page=${page}&size=${size}${k}`);
}
createSalle(s: Partial<Salle>): Observable<Salle> {
  return this.http.post<Salle>(`${this.base}/salles`, s);
}
updateSalle(id: number, s: Partial<Salle>): Observable<Salle> {
  return this.http.put<Salle>(`${this.base}/salles/${id}`, s);
}
deleteSalle(id: number): Observable<void> {
  return this.http.delete<void>(`${this.base}/salles/${id}`);
}

// ---------------- NOTES ----------------
getNotesPage(page = 0, size = 5): Observable<PageResponse<Note>> {
  return this.http.get<PageResponse<Note>>(`${this.base}/notes?page=${page}&size=${size}`);
}
getNotesFormData(): Observable<{ etudiants: any[]; cours: any[] }> {
  return this.http.get<{ etudiants: any[]; cours: any[] }>(`${this.base}/notes/form-data`);
}
createNote(n: Partial<Note>): Observable<Note> {
  return this.http.post<Note>(`${this.base}/notes`, n);
}
updateNote(id: number, n: Partial<Note>): Observable<Note> {
  return this.http.put<Note>(`${this.base}/notes/${id}`, n);
}
deleteNote(id: number): Observable<void> {
  return this.http.delete<void>(`${this.base}/notes/${id}`);
}

// ---------------- SEANCES ----------------
// backend list renvoie { seances: Page<Seance>, cours, salles, groupes, keyword }
getSeances(keyword = '', page = 0, size = 5): Observable<any> {
  return this.http.get<any>(
    `${this.base}/seances?keyword=${encodeURIComponent(keyword)}&page=${page}&size=${size}`
  );
}
getSeancesFormData(): Observable<{ cours: any[]; salles: any[]; groupes: any[] }> {
  return this.http.get<{ cours: any[]; salles: any[]; groupes: any[] }>(`${this.base}/seances/form-data`);
}
createSeance(req: SeanceUpsertRequest): Observable<Seance> {
  return this.http.post<Seance>(`${this.base}/seances`, req);
}
updateSeance(id: number, req: SeanceUpsertRequest): Observable<Seance> {
  return this.http.put<Seance>(`${this.base}/seances/${id}`, req);
}
deleteSeance(id: number): Observable<void> {
  return this.http.delete<void>(`${this.base}/seances/${id}`);
}


getAllSeancesWithDetails(): Observable<SeanceDetails[]> {
  return this.http.get<SeanceDetails[]>(`${this.base}/seances/all`);
}
}
