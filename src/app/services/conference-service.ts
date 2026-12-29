import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Conference } from '../models/conference';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ConferenceService {
  private _http = inject(HttpClient);
  apiUrl : string = "http://localhost:3000/conferences";
  getAllConferences(): Observable<Conference[]>{
    console.log(this._http.get<Conference[]>(this.apiUrl));
    return this._http.get<Conference[]>(this.apiUrl);
  }

  addConference(c:any): Observable<Conference>{
    return this._http.post<Conference>(this.apiUrl,c);
  }

   updateConference(id:number,c:Conference): Observable<Conference>{
    return this._http.put<Conference>(this.apiUrl+"/"+id,c);
  }
  deleteConference(id:number): Observable<Conference>{
    return this._http.delete<Conference>(this.apiUrl+"/"+id);
  }

  getConferenceById(id:number): Observable<Conference>{
    return this._http.get<Conference>(this.apiUrl+"/"+id);
  }
}
