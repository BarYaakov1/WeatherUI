import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class WeatherService {
  private apiUrl = 'http://localhost:5088/weather/forecast'; 

  constructor(private http: HttpClient) {}

  getForecast(city: string, days: number): Observable<any> {
    return this.http.get(`${this.apiUrl}?city=${city}&days=${days}`);
  }
}
