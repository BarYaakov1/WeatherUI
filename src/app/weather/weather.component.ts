import { Component, OnInit } from '@angular/core';
import { WeatherService } from '../services/weather.service';

@Component({
  selector: 'app-weather',
  templateUrl: './weather.component.html',
  styleUrls: ['./weather.component.css'],
})
export class WeatherComponent implements OnInit {
  countries = [
    { name: 'United Kingdom', cities: ['London', 'Manchester', 'Birmingham'] },
    { name: 'USA', cities: ['New York', 'Los Angeles', 'Chicago'] },
    { name: 'Israel', cities: ['Tel Aviv', 'Jerusalem', 'Haifa'] }
  ];

  selectedCountry = '';
  cities: string[] = [];
  selectedCity = '';
  forecastDays = 3;
  forecast: any;
  forecastDaysArray: number[] = [];

  constructor(private weatherService: WeatherService) {}

  ngOnInit() {
    this.selectedCountry = this.countries[0].name;
    this.onCountryChange();
  }

  onCountryChange() {
    const country = this.countries.find(c => c.name === this.selectedCountry);
    this.cities = country?.cities || [];
    this.selectedCity = this.cities[0];
  }

  getForecast() {
    this.forecastDaysArray = Array(this.forecastDays).fill(0);
    this.weatherService.getForecast(this.selectedCity, this.forecastDays).subscribe(data => {
      this.forecast = data;
    });
  }
}
