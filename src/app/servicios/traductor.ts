import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root',
})
export class TraductorService {
  constructor(private http: HttpClient) {}

  getLanguages(): Observable<any> {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'x-rapidapi-host': 'google-translate113.p.rapidapi.com',
        'x-rapidapi-key': '54ca09fedbmsh798cd2515bc34b5p1ac5b2jsn8d4150a4b076',
      }),
    }

    return this.http.get("https://google-translate113.p.rapidapi.com/api/v1/translator/support-languages", httpOptions); 
  }

  translate(source: string, target: string, text: string): Observable<any> {
    let httpOptions = {
      headers: new HttpHeaders({
        'Content-Type': 'application/json',
        'x-rapidapi-host': 'google-translate113.p.rapidapi.com',
        'x-rapidapi-key': '54ca09fedbmsh798cd2515bc34b5p1ac5b2jsn8d4150a4b076',
      }),
    }

    let body = {
      "from": source,
      "to": target,
      "text": text
    }

    return this.http.post("https://google-translate113.p.rapidapi.com/api/v1/translator/text", body, httpOptions);
  }
}
