import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { BooksessionModal } from 'src/app/core/interfaces/UserDetails ';
import { CourseService } from 'src/app/core/services/course.service';
import { LoadingService } from 'src/app/core/services/loading.service';

@Component({
  selector: 'app-book-session',
  templateUrl: './book-session.component.html',
  styleUrls: ['./book-session.component.css']
})
export class BookSessionComponent implements OnInit {
  bookSessionForm!: FormGroup;
  booksessionObj!:BooksessionModal;
  studentInfo: any;
  deserealizedStudentInfo: any;
  studentEmail!: string;
  studentContact!: string;
  studentDOB!: string;
  selectedCourseOptions: string[] = [];
  courseName!: string;
  isSubmitted:boolean=false;
  testScore:number=0;



  @Input() selectedOptions: string[] = []; //fetched to bind it in selected courses dropdown
  @Input() teacherInfo?:string;
  @Input() teacherEmail?:string;
  @Input() subject?:string;


  constructor(private fb: FormBuilder, private route: ActivatedRoute, private _courseService: CourseService, private loadingService: LoadingService) { }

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
      testScore: [],
      teacherName: [this.teacherInfo],
      inputCourseList: ['Your Selected Courses']
    });
  }

  // Custom validator for 10-digit number
  tenDigitValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    return value && value.toString().length === 10 ? null : { tenDigit: true };
  }

  loadInitialData(): void {
    // this.route.url.subscribe(urlSegments => {
    //   if (urlSegments.length >= 1) {
    //     this.courseName = urlSegments[0].path; // courseName is fetched to place check in modal.
    //   }
    // });

    // if (this.studentInfo) {
    //   this.deserealizedStudentInfo = JSON.parse(this.studentInfo);
    //   this.studentEmail = this.deserealizedStudentInfo["email"];
    //   this.studentContact = this.deserealizedStudentInfo["contact"];
    //   this.studentDOB = this.deserealizedStudentInfo["dob"];

    //   this.bookSessionForm.patchValue({
    //     inputEmail: this.studentEmail,
    //     inputContact: this.studentContact,
    //     inputDob: this.studentDOB,
    //     testScore: this.testInfo?.testScore,
    //     teacherName:this.teacherInfo
    //   });
    // }

    const testInfoString = localStorage.getItem('TestInfo'); // Get serialized data
    const userInfoString = localStorage.getItem('UserInfo'); // Get serialized data
    console.log(this.subject,'from 17nov');
    if (testInfoString && userInfoString) {
      const testInfo = JSON.parse(testInfoString); // Parse JSON string into an object
      const userInfo = JSON.parse(userInfoString);
      this.testScore = testInfo.testScore;

      this.bookSessionForm.patchValue({
            inputEmail: userInfo["email"],
            inputContact: userInfo["contact"],
            inputDob: userInfo["dob"],
            testScore: this.subject==testInfo.testSubject?testInfo.testScore:-1,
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
        testScore: this.testScore,
        selectedCourses: this.selectedOptions,
        teacherAssigned: this.bookSessionForm.value["teacherName"],
        teacherEmail:this.teacherEmail!
      }
      this.loadingService.loadingOn();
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
