import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Student } from 'src/app/core/interfaces/Student';
import { Teacher } from 'src/app/core/interfaces/Teacher';
import { AdminService } from 'src/app/core/services/admin.service';
import { SweetalertService } from 'src/app/core/services/sweetalert.service';

@Component({
  selector: 'app-editentity',
  standalone: false,
  templateUrl: './editentity.component.html',
  styleUrls: ['./editentity.component.css']
})
export class EditentityComponent implements OnChanges {
  @Input() updateTeacher?: Teacher;
  @Input() updateStudent?: Student;
  AddTeacherForm!: FormGroup;
  AddStudentForm!: FormGroup;
  isShowTeacherModal:boolean=false;
  isShowStudentModal:boolean=false;
  isSubmitted: boolean = false;

  constructor(private fb: FormBuilder, private _db: AdminService, private alerts: SweetalertService) {}

  ngOnInit() {
    this.initializeForm();
    this.initializeStudentForm();
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['updateTeacher'] && this.updateTeacher) {
      this.isShowTeacherModal=true;
      this.patchTeacherForm(this.updateTeacher);
    }

    if (changes['updateStudent'] && this.updateStudent) {
      this.isShowStudentModal=true;
      this.patchStudentForm(this.updateStudent);
    }
  }

  initializeForm() {
    this.AddTeacherForm = this.fb.group({
      FullName: ['', [Validators.required]],
      Email: ['', [Validators.required, Validators.email]],
      Contact: ['', [Validators.required, this.tenDigitValidator]],
      Subject: ['', [Validators.required]],
      HighestQualification: ['', [Validators.required]],
      DisplayPicture: [],
      IntroVideo: [],
      Address: ['', [Validators.required]],
      IsAvailable: [],
      Level: ['', [Validators.required]]
    });
  }

  initializeStudentForm()
  {
    this.AddStudentForm = this.fb.group({
      FullName:['',[Validators.required]],
      Email:['',[Validators.required, Validators.email]],
      Contact:['',[Validators.required,this.tenDigitValidator]],
      Subject:['',[Validators.required]],
      Dob:['',[Validators.required]],
      DisplayPicture:[],
      Address:['',[Validators.required]],
      IsAvailable:[],
      PaymentPlan:['',[Validators.required]],
      TeacherId:['',[Validators.required]]
    });
  }

  patchTeacherForm(teacher: Teacher) {
    this.AddTeacherForm.patchValue({
      FullName: teacher.fullName,
      Email: teacher.email,
      Contact: teacher.contact,
      Subject: teacher.subject,
      HighestQualification: teacher.highestQualification,
      Address: teacher.address,
      IsAvailable: teacher.isAvailable,
      Level: teacher.level
    });
  }
  patchStudentForm(student:Student)
  {
    this.AddStudentForm.patchValue({
      FullName: student.fullName,
      Email: student.email,
      Contact: student.contact,
      Subject: student.course,
      Dob: student.dob,
      Address: student.address,
      PaymentPlan: student.paymentPlan,
      IsPayement: student.isPayment,
    });
  }

  updatedTeacher(updatedTeacher:Teacher)
  {
    if(updatedTeacher)
    {
      this._db.UpdateTeacherById(updatedTeacher.id,updatedTeacher).subscribe({
        next:(response)=>{

        },
        error(err)
        {

        }

      })
    }
  }

  CloseModal(modelType:string)
  {
    if(modelType=='Teacher')
      this.isShowTeacherModal=false;
    else
    {
      this.isShowStudentModal=false;
    }
    

  }

  tenDigitValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    return value && value.toString().length === 10 ? null : { tenDigit: true };
  }
}
