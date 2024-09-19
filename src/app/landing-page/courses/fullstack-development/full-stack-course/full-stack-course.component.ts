import { Component, OnInit } from '@angular/core';
import { AboutTeacher } from 'src/app/core/interfaces/about-teacher';
import { CourseService } from 'src/app/core/services/course.service';
import { SweetalertService } from 'src/app/core/services/sweetalert.service';

@Component({
  selector: 'app-full-stack-course',
  templateUrl: './full-stack-course.component.html',
  styleUrls: ['./full-stack-course.component.css']
})
export class FullStackCourseComponent implements OnInit {
  selectedCourseOptions: string[] = [];
  selectedTeacher: AboutTeacher | null = null;
  teacherDynamicList: AboutTeacher[] = [];
  chosenTeacherName?:string;
  chosenTeacherEmail?:string;
  subject: string = "CrashCourse";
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
    private _service: CourseService
  ) {}

  ngOnInit(): void {
    this.fetchTeachers();
  }

  fetchTeachers(): void {
    this._service.getTeachersByCourse(this.subject).subscribe({
      next: (response: AboutTeacher[]) => {
        this.teacherDynamicList = response;  //this will be binded to template once backend is done
      },
      error: (error) => {
        console.error('Error fetching teachers:', error);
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

  checkModal(teacherName:string,teacherEmail:string): void {
    this.chosenTeacherName=teacherName;
    this.chosenTeacherEmail=teacherEmail;
    if (this.selectedCourseOptions.length === 0) {
      this.alert.showEmptyOptionsToast();
    }
  }

  knowTeacher(teacher: AboutTeacher): void {
    this.selectedTeacher = teacher;
  }
}

