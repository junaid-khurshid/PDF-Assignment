import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import {PdfGenerationService} from '../service/pdfGeneration.service'

interface WeatherForecast {
  date: string;
  temperatureC: number;
  temperatureF: number;
  summary: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  public forecasts: WeatherForecast[] = [];

  constructor(private pdfService: PdfGenerationService) {}

  ngOnInit() {
    
  }

  jobOffer = {
    candidateName: '',
    positionTitle: '',
    companyName: '',
    startDate: '',
    salary: '',
    location: '',
    schedule: ''
  };

  generateOfferLetter() {
    this.pdfService.generateOfferLetter(this.jobOffer).subscribe((response: Blob) => {
      const fileURL = window.URL.createObjectURL(response);
      window.open(fileURL);
    });
  }

  title = 'pdf-assignment.client';
}
