import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { BooksessionModal } from 'src/app/core/interfaces/booksession-modal';
import { CourseService } from 'src/app/core/services/course.service';

@Component({
  selector: 'app-book-session',
  templateUrl: './book-session.component.html',
  styleUrls: ['./book-session.component.css']
})
export class BookSessionComponent implements OnInit {
  bookSessionForm!: FormGroup;
  booksessionObj!:BooksessionModal;
  testScore: string | null = "";
  studentInfo: any;
  deserealizedStudentInfo: any;
  studentEmail!: string;
  studentContact!: string;
  studentDOB!: string;
  selectedCourseOptions: string[] = [];
  courseName!: string;
  isSubmitted:boolean=false;


  @Input() selectedOptions: string[] = []; //fetched to bind it in selected courses dropdown
  @Input() teacherInfo?:string;
  @Input() teacherEmail?:string;

  constructor(private fb: FormBuilder, private route: ActivatedRoute, private _courseService: CourseService) { }

  ngOnInit(): void {
    this.initializeForm();
    this.loadInitialData();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['teacherInfo'] && !changes['teacherInfo'].firstChange) {
      this.bookSessionForm.patchValue({
        teacherName: this.teacherInfo
      });
    }
  }

  initializeForm(): void {
    this.bookSessionForm = this.fb.group({
      inputEmail: ['', [Validators.required, Validators.email]],
      inputContact: ['', [Validators.required, this.tenDigitValidator]],
      inputDob: ['', Validators.required],
      inputSlot: ['', Validators.required],
      inputSessionDate: ['', Validators.required],
      testScore: [0],
      teacherName: [''],
      inputCourseList: ['Your Selected Courses']
    });
  }

  // Custom validator for 10-digit number
  tenDigitValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    return value && value.toString().length === 10 ? null : { tenDigit: true };
  }

  loadInitialData(): void {
    this.route.url.subscribe(urlSegments => {
      if (urlSegments.length >= 1) {
        this.courseName = urlSegments[0].path; // courseName is fetched to place check in modal.
      }
    });

    this.testScore = sessionStorage.getItem('Test-Score');
    this.studentInfo = sessionStorage.getItem('Student-Info');

    if (this.studentInfo) {
      this.deserealizedStudentInfo = JSON.parse(this.studentInfo);
      this.studentEmail = this.deserealizedStudentInfo["email"];
      this.studentContact = this.deserealizedStudentInfo["contact"];
      this.studentDOB = this.deserealizedStudentInfo["dob"];

      this.bookSessionForm.patchValue({
        inputEmail: this.studentEmail,
        inputContact: this.studentContact,
        inputDob: this.studentDOB,
        testScore: this.testScore,
        teacherName:this.teacherInfo
      });
    }
  }

  confirmSlot(): void {
    this.isSubmitted=true;
    if(this.bookSessionForm.valid)
    {
      const demoObj:BooksessionModal={
        studentEmail: this.bookSessionForm.value["inputEmail"],
        dob: this.bookSessionForm.value["inputDob"],
        studentContact: this.bookSessionForm.value["inputContact"],
        slotTime: this.bookSessionForm.value["inputSlot"],
        demoDate: this.bookSessionForm.value["inputSessionDate"],
        testScore: this.bookSessionForm.value["testScore"],
        selectedCourses: this.selectedOptions,
        teacherAssigned: this.bookSessionForm.value["teacherName"],
        teacherEmail:this.teacherEmail!
      }
      console.log(demoObj);
      this._courseService.BookSession(demoObj).subscribe({
        next:(response)=>{
          console.log(response);
        },
        error:(response)=>{
          console.log(response);
        }});
    }
    
  }
}
