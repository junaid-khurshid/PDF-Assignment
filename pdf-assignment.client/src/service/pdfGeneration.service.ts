import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as environment from '../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class PdfGenerationService {

  constructor(private http: HttpClient) { }

  generateOfferLetter(jobOffer: any): Observable<Blob> {
    return this.http.post(`${environment.environment.baseUrl}/api/pdfgeneration/generateofferletter`, jobOffer, {
      responseType: 'blob',
    });
  }
}
