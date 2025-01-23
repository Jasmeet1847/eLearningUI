import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Student } from 'src/app/core/interfaces/Student';
import { Teacher } from 'src/app/core/interfaces/Teacher';
import { AdminService } from 'src/app/core/services/admin.service';
import { SweetalertService } from 'src/app/core/services/sweetalert.service';
import { TokenService } from 'src/app/core/services/token.service';

declare var bootstrap: any;

@Component({
  selector: 'app-dashboard',
  standalone: false,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  userRole!:string;
  teachersList: any;
  AddTeacherForm!:FormGroup;
  AddStudentForm!:FormGroup;
  isSubmitted:boolean=false;
  isTeacherListLoaded=false;
  @ViewChild('AddTeacherModal', { static: false }) addTeacherModal!: ElementRef;
  constructor(private _token:TokenService,private fb: FormBuilder,private _db:AdminService,private alerts:SweetalertService)
  {
  }

  ngOnInit():void
  {
    this.AddTeacherForm = this.fb.group({
      fullName:['',[Validators.required]],
      email:['',[Validators.required, Validators.email]],
      password:['',[Validators.required]],
      contact:['',[Validators.required,this.tenDigitValidator]],
      subject:['',[Validators.required]],
      highestQualification:['',[Validators.required]],
      displayPictureFile:['',[Validators.required]],
      introVideo:['',[Validators.required]],
      address:['',[Validators.required]],
      selfDescription:['',[Validators.required]],
      IsAvailable:[],
      level:['',[Validators.required]]
    });

    this.AddStudentForm = this.fb.group({
      FullName:['',[Validators.required]],
      Email:['',[Validators.required, Validators.email]],
      Password:['',[Validators.required]],
      Contact:['',[Validators.required,this.tenDigitValidator]],
      Subject:['',[Validators.required]],
      Dob:['',[Validators.required]],
      DisplayPicture:[''],
      Address:['',[Validators.required]],
      IsAvailable:[],
      PaymentPlan:['',[Validators.required]],
      TeacherId:['',[Validators.required]]
    });

    this.loadTeacher();
    this.userRole = this._token.getUserRole() ?? 'Unknown Role';
  }

  SaveTeacher()
  {
    this.isSubmitted=true;
    if(this.AddTeacherForm.valid)
    {
      debugger;
      const teacherFormData = new FormData();
      const displayPicture = this.AddTeacherForm.get('displayPictureFile')?.value;
      const introVideo = this.AddTeacherForm.get('introVideo')?.value;
      if (displayPicture || introVideo) {
        teacherFormData.append('displayPictureFile', displayPicture, displayPicture.name);
        teacherFormData.append('introVideoFile', introVideo, introVideo.name);
      }

      const teacherDetails:Teacher=this.AddTeacherForm.value;
      teacherFormData.append('fullName', teacherDetails.fullName);
      teacherFormData.append('email', teacherDetails.fullName);
      teacherFormData.append('password', teacherDetails.password);
      teacherFormData.append('contact', teacherDetails.contact);
      teacherFormData.append('selfDescription', teacherDetails.selfDescription);
      teacherFormData.append('subject', teacherDetails.subject);
      teacherFormData.append('highestQualification', teacherDetails.highestQualification);
      teacherFormData.append('address', teacherDetails.address);
      teacherFormData.append('level', teacherDetails.level);
      this._db.AddTeacher(teacherFormData).subscribe({
        next: (response:string) => {
          this.alerts.showSuccessToast('Teacher Added');
          debugger;
          const modal = new bootstrap.Modal(this.addTeacherModal.nativeElement);
          modal.hide();
        },
        error(err:string)
        {
          console.log(err);
        }
      });
            
    }
  }

  SaveStudent()
  {
    this.isSubmitted=true;
    if(this.AddStudentForm.valid)
    {
      const studentDetails:Student=this.AddStudentForm.value;
      console.log(studentDetails);
      this._db.AddStudent(studentDetails).subscribe({
        next: (response:string) => {
          this.alerts.showSuccessToast('Student Added');
          debugger;
          const modal = new bootstrap.Modal(this.addTeacherModal.nativeElement);
          modal.hide();
        },
        error(err:string)
        {
          console.log(err);
        }
      });
            
    }
  }

  loadTeacher()
  {
    debugger;
    const cachedTeachers = localStorage.getItem('teachersList');
    if (cachedTeachers) {
      this.teachersList = JSON.parse(cachedTeachers);
    }
    else{
      this._db.GetAllTeachers().subscribe({
        next: (response) => {
          this.teachersList = response;
          this.isTeacherListLoaded=true;
          localStorage.setItem('teachersList', JSON.stringify(this.teachersList));
        },
        error(err:string)
        {
           console.log(err);
        }
      })
    }
  }

  onVideoLoad(event: Event)
  {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      this.AddTeacherForm.patchValue({
        introVideo: file  // Set the file to the form control
      });
    }
  }

  onImageLoad(event: Event): void {
    const input = event.target as HTMLInputElement;
  
    if (!input.files || input.files.length === 0) {
      console.error('No file selected.');
      return;
    }
  
    const file = input.files[0];
    const allowedFormats = ['image/jpeg', 'image/png', 'image/jpg'];
    const maxFileSize = 5 * 1024 * 1024; // 5MB in bytes
  
    if (!allowedFormats.includes(file.type)) {
      alert('Only JPEG and PNG images are allowed.');
      input.value = ''; // Clear the input
      return;
    }
  
    if (file.size > maxFileSize) {
      alert('File size must not exceed 5MB.');
      input.value = ''; // Clear the input
      return;
    }

    if (file) {
      this.AddTeacherForm.patchValue({
        displayPictureFile: file  // Set the file to the form control
      });
    }
  }
  

  tenDigitValidator(control: AbstractControl): ValidationErrors | null {
      const value = control.value;
      return value && value.toString().length === 10 ? null : { tenDigit: true };
  }

}
