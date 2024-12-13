import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { StudentInfo } from 'src/app/core/interfaces/UserDetails ';

@Component({
  selector: 'app-take-test',
  templateUrl: './take-test.component.html',
  styleUrls: ['./take-test.component.css']
})
export class TakeTestComponent implements OnInit {
  testInfoModal!: FormGroup;
  studentDob!: string;
  studentAge!: number;
  toggleStartTestButton: boolean = true;
  isSubmitted: boolean = false;

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.initializeForm();
  }

  initializeForm(): void {
    this.testInfoModal = this.fb.group({
      inputEmail: ['', [Validators.required, Validators.email]],
      inputContact: ['', [Validators.required, this.tenDigitValidator]],
      inputDob: ['', Validators.required]
    });
  }

  // Custom validator for 10-digit number
  tenDigitValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    return value && value.toString().length === 10 ? null : { tenDigit: true };
  }

  SubmitInfo(): void {
    this.isSubmitted = true; // Mark the form as submitted

    if (this.testInfoModal.invalid) {
      this.testInfoModal.markAllAsTouched(); // Trigger validation messages
      return;
    }

    this.toggleStartTestButton = false;
    this.studentDob = this.testInfoModal.value['inputDob'];
    const birthYear = new Date(this.studentDob).getFullYear();
    const currentYear = new Date().getFullYear();
    this.studentAge = currentYear - birthYear;

    try {
      const studentObj: StudentInfo = {
        email: this.testInfoModal.value['inputEmail'],
        dob: this.testInfoModal.value['inputDob'],
        contact: this.testInfoModal.value['inputContact']
      };
      
      sessionStorage.setItem('Student-Info', JSON.stringify(studentObj));
    } catch (e) {
      console.error('Error saving to sessionStorage', e);
    }
  }
}
