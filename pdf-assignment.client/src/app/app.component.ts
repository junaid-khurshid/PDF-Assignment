import { Component, OnInit } from '@angular/core';
import {PdfGenerationService} from '../service/pdfGeneration.service'


@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  constructor(private pdfService: PdfGenerationService) {}

  ngOnInit() {
    
  }

  offer = {
    candidateName: '',
    emailaddress : '',
    positionTitle: '',
    companyName: '',
    startDate: '',
    salary: '',
    location: '',
    schedule: '',
    AcceptanceDeadLine: ''
  };

  generateOfferLetter() {
    this.pdfService.generateOfferLetter(this.offer).subscribe((blob: Blob) => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'OfferLetter.pdf';
      a.click();
      window.URL.revokeObjectURL(url);
    }, error => {
      console.error('Error downloading PDF:', error);
    });
  }
}
