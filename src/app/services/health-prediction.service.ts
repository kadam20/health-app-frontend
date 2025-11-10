import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment.development';

export interface HealthData {
  Age: number | null;
  Gender: string;
  Glucose: number | null;
  Blood_Pressure: number | null;
  BMI: number | null;
  Oxygen_Saturation: number | null;
  LengthOfStay: number | null;
  Cholesterol: number | null;
  Triglycerides: number | null;
  HbA1c: number | null;
  Smoking: string;
  Alcohol: string;
  Physical_Activity: number | null;
  Diet_Score: number | null;
  Family_History: string;
  Stress_Level: number | null;
  Sleep_Hours: number | null;
}

export interface PredictionResponse {
  prediction: number;
  probability?: number;
}

@Injectable({
  providedIn: 'root',
})
export class HealthPredictionService {
  private readonly apiUrl = environment.apiUrl;

  private readonly _http = inject(HttpClient);

  predict(healthData: HealthData): Observable<PredictionResponse> {
    return this._http.post<PredictionResponse>(`${this.apiUrl}/test`, healthData);
  }
}
