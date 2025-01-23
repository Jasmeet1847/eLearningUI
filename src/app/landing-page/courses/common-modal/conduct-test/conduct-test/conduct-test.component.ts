import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Question } from 'src/app/core/interfaces/question';
import { testInfo,TempTestRegister } from 'src/app/core/interfaces/UserDetails ';
import { CourseService } from 'src/app/core/services/course.service';
import { QuestionService } from 'src/app/core/services/question.service';
import { SweetalertService } from 'src/app/core/services/sweetalert.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-conduct-test',
  templateUrl: './conduct-test.component.html',
  styleUrls: ['./conduct-test.component.css']
})
export class ConductTestComponent {
  testObj!:FormGroup;
  saveResponses!:FormGroup
  isTestFormHidden:boolean = false;
  studentAge:number = 0;
  studentSubject:string = '';
  filteredQuestion : Question[]=[];
  currentYear : number =2024;
  testInfo:testInfo={
    testScore:0,
    testSubject:''
  }
  constructor(private fb:FormBuilder, private question:QuestionService, private alerts:SweetalertService, private router: Router,
    private _db:CourseService
  ) 
  { }

  ngOnInit(): void 
  {
    this.testObj=this.fb.group({
      fullname:['',[Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      contact: ['', [Validators.required,this.tenDigitValidator]],
      subject:['',[Validators.required]],
      dob: ['', Validators.required]
    });

    this.saveResponses=this.fb.group({
      option1:[],
      option2:[],
      option3:[],
      option4:[],
      option5:[],
    })
  }

  testInfoForm()
  {
    const studentInfo:TempTestRegister=this.testObj.value;
    if (this.testObj.invalid) {
      // Mark all controls as touched to trigger validation messages
      this.testObj.markAllAsTouched();
      return;
    }
  
    // Form is valid,
    localStorage.setItem('UserInfo', JSON.stringify(this.testObj.value)); // Save to localStorage
    this.isTestFormHidden = true;
    let studentDob = this.testObj.value['dob'];
    const dobArray = studentDob.split("-");
    this.studentAge = this.currentYear-parseInt(dobArray[0]);
    this.studentSubject = this.testObj.value['subject'];
    // load questions
    this.loadQuestions(this.studentAge,this.studentSubject);
    this.SaveUserInfoToTempTable(studentInfo);
  }

  loadQuestions(studentAge:number,studentSubject:string)
  {
    this.filteredQuestion=this.question.getQuestions(studentAge,studentSubject);
    if(this.filteredQuestion)
    {
      this.isTestFormHidden=true;
    }
    console.log(this.filteredQuestion);
  }

  SubmitTest()
  {
     //calculate the score
     let score=0;
     this.saveResponses.value;
     // Convert the object's values to an array
     const attemptedAnswers = Object.values(this.saveResponses.value);
     for(let i=0;i<this.filteredQuestion.length;i++)
     {
        if(attemptedAnswers[i]==this.filteredQuestion[i].correctAnswer)
        {
            score++;
        }
     }

     //show alert
     this.alerts.showSuccessToast('Test has been submitted');
     //now save the score and show it in resepective course
     this.testInfo["testScore"]=score;
     this.testInfo["testSubject"]=this.studentSubject;
     localStorage.setItem('TestInfo', JSON.stringify(this.testInfo)); // Save to localStorage

     setTimeout(() => {
      this.router.navigate(['']);
     }, 500);
  }

  SaveUserInfoToTempTable(studentInfo:TempTestRegister)
  {
     this._db.saveTestRegistrationDetails(studentInfo).subscribe({
      next()
      {

      },
      error(err)
      {
        
      }
     })
  }

  // Custom validator for 10-digit number
  tenDigitValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    return value && value.toString().length === 10 ? null : { tenDigit: true };
  }

  
}
