import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { SelectModule } from 'primeng/select';
import { CardModule } from 'primeng/card';
import { TooltipModule } from 'primeng/tooltip';
import { HttpClientModule } from '@angular/common/http';
import {
  HealthPredictionService,
  HealthData,
  PredictionResponse,
} from './services/health-prediction.service';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    ButtonModule,
    FormsModule,
    InputTextModule,
    InputNumberModule,
    SelectModule,
    CardModule,
    TooltipModule,
    HttpClientModule,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('health-ml-frontend');

  isLoading = false;
  predictionResult: PredictionResponse | null = null;
  errorMessage: string | null = null;

  constructor(private healthPredictionService: HealthPredictionService) {}

  // Form data - filled with dummy values for testing
  formData = {
    Age: 46.0,
    Gender: 'Male',
    Glucose: 137.04,
    Blood_Pressure: 135.27,
    BMI: 28.9,
    Oxygen_Saturation: 96.04,
    LengthOfStay: 6.0,
    Cholesterol: 231.88,
    Triglycerides: 210.56,
    HbA1c: 7.61,
    Smoking: '0',
    Alcohol: '0',
    Physical_Activity: -0.2,
    Diet_Score: 3.54,
    Family_History: '0',
    Stress_Level: 5.07,
    Sleep_Hours: 6.05,
  };

  genderOptions = [
    { label: 'Male', value: 'Male' },
    { label: 'Female', value: 'Female' },
  ];

  binaryOptions = [
    { label: 'No', value: '0' },
    { label: 'Yes', value: '1' },
  ];

  onUploadData() {
    console.log('Upload data button clicked');
    // Add your upload logic here
  }

  onSubmitForm() {
    if (this.isFormValid()) {
      this.isLoading = true;
      this.errorMessage = null;
      this.predictionResult = null;

      console.log('Submitting form data:', this.formData);

      this.healthPredictionService.predict(this.formData as HealthData).subscribe({
        next: (response) => {
          console.log('Prediction response:', response);
          this.predictionResult = response;
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Prediction error:', error);
          this.errorMessage =
            'Failed to get prediction. Please check if the server is running on localhost:8000';
          this.isLoading = false;
        },
      });
    }
  }

  private isFormValid(): boolean {
    return Object.values(this.formData).every(
      (value) => value !== null && value !== '' && value !== undefined
    );
  }
}
