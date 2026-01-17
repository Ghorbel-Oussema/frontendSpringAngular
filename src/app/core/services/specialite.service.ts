import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({ providedIn: 'root' })
export class SpecialiteService {

  private api = environment.apiUrl + '/specialites';

  constructor(private http: HttpClient) {}

  findAll() {
    return this.http.get<any[]>(this.api);
  }
}


