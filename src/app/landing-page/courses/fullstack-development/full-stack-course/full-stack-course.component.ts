import { Component, OnInit } from '@angular/core';
import { AboutTeacher } from 'src/app/core/interfaces/about-teacher';
import { Teacher } from 'src/app/core/interfaces/Teacher';
import { CourseService } from 'src/app/core/services/course.service';
import { LoadingService } from 'src/app/core/services/loading.service';
import { SweetalertService } from 'src/app/core/services/sweetalert.service';
import { TokenService } from 'src/app/core/services/token.service';

@Component({
  selector: 'app-full-stack-course',
  templateUrl: './full-stack-course.component.html',
  styleUrls: ['./full-stack-course.component.css']
})
export class FullStackCourseComponent implements OnInit {
  userRole!:string;
  selectedCourseOptions: string[] = [];
  selectedTeacher: Teacher | null = null;
  teacherDynamicList: Teacher[] = [];
  chosenTeacherName?:string;
  chosenTeacherEmail?:string;
  subjectInfo: string = "Programming";
  options: string[] = ['Frontend Development', 'Backend Development', 'FullStack Development', 'Database','Azure Developer'];

  // Static teacher list
  teacherList:AboutTeacher[]=[
    {
      id:1,
      name:'Jasmeet',
      designation:'Public-Speaker',
      email:'jasmeet@gmail.com',
      displayPicture:'assets/images/programming-background-with-person-working-with-codes-computer_23-2150010136.avif',
      introVideo:'assets/images/programming-background-with-person-working-with-codes-computer_23-2150010136.avif',
      selfDescription:'hi guys i am blah blah blah hi guys i am blah blah blah hi guys i am blah blah blah hi guys i am blah blah blah hi guys i am blah blah blah',
    },
    {
      id:1,
      name:'Tarannum',
      designation:'Public-Speaker',
      email:'tarannum@gmail.com',
      displayPicture:'assets/images/programming-background-with-person-working-with-codes-computer_23-2150010136.avif',
      introVideo:'assets/images/programming-background-with-person-working-with-codes-computer_23-2150010136.avif',
      selfDescription:'hi guys i am blah blah blah hi guys i am blah blah blah hi guys i am blah blah blah hi guys i am blah blah blah hi guys i am blah blah blah',
    },
    {
      id:1,
      name:'Shanu',
      designation:'Public-Speaker',
      email:'shanu@gmail.com',
      displayPicture:'assets/images/programming-background-with-person-working-with-codes-computer_23-2150010136.avif',
      introVideo:'assets/images/programming-background-with-person-working-with-codes-computer_23-2150010136.avif',
      selfDescription:'hi guys i am blah blah blah hi guys i am blah blah blah hi guys i am blah blah blah hi guys i am blah blah blah hi guys i am blah blah blah',
    }
  ]

  constructor(
    private alert: SweetalertService,
    private _service: CourseService,
    private _token:TokenService,
    private _loader:LoadingService
  ) {}

  ngOnInit(): void {
    this.fetchTeachers();
    this.userRole = this._token.getUserRole() ?? 'Unknown Role';
  }

  fetchTeachers(): void {
    const baseUrl = 'https://localhost:7169';
    this._loader.loadingOn();
    this._service.getTeachersBySubject(this.subjectInfo).subscribe({
      next: (response: Teacher[]) => {
        if (response && response.length > 0) {
          this.teacherDynamicList = response.map(teacher => ({
            ...teacher,
            displayPicture: `${baseUrl}${teacher.displayPicture}`
          }));
        } else {
          console.warn('No teachers found for the selected subject.');
          this.teacherDynamicList = [];
        }
        this._loader.loadingOff();
      },
      error: (error) => {
        this._loader.loadingOff();
      }
    });
  }
  

  addToSelection(option: string): void {
    if (!this.selectedCourseOptions.includes(option)) {
      this.selectedCourseOptions.push(option);
    }
  }

  removeFromSelection(option: string): void {
    const index = this.selectedCourseOptions.indexOf(option);
    if (index > -1) {
      this.selectedCourseOptions.splice(index, 1);
    }
  }

  checkModal(teacherName:string): void {
    this.chosenTeacherName=teacherName;
    if (this.selectedCourseOptions.length === 0) {
      this.alert.showEmptyOptionsToast();
    }
  }

  knowTeacher(teacher: Teacher): void {
    this.selectedTeacher = teacher;
  }
}

