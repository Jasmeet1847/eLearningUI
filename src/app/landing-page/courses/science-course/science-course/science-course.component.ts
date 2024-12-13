import { Component, Input, OnInit } from '@angular/core';
import { AboutTeacher } from 'src/app/core/interfaces/about-teacher';
import { CourseService } from 'src/app/core/services/course.service';
import { SweetalertService } from 'src/app/core/services/sweetalert.service';

@Component({
  selector: 'app-science-course',
  templateUrl: './science-course.component.html',
  styleUrls: ['./science-course.component.css']
})
export class ScienceCourseComponent implements OnInit {
  selectedCourseOptions: string[] = [];
  selectedTeacher: AboutTeacher | null = null;
  teacherDynamicList: AboutTeacher[] = [];
  chosenTeacherName?:string;
  subjectInfo: string = "Science";
  options: string[] = ['1st', '2nd', '3rd', '4th','5th','6th','7th','8th','9th','10th'];

  // Static teacher list
  teacherList:AboutTeacher[]=[
    {
      id:1,
      name:'Jasmeet',
      designation:'Public-Speaker',
      email:'',
      displayPicture:'assets/images/programming-background-with-person-working-with-codes-computer_23-2150010136.avif',
      introVideo:'assets/images/programming-background-with-person-working-with-codes-computer_23-2150010136.avif',
      selfDescription:'hi guys i am blah blah blah hi guys i am blah blah blah hi guys i am blah blah blah hi guys i am blah blah blah hi guys i am blah blah blah',
    },
    {
      id:1,
      name:'Tarannum',
      designation:'Public-Speaker',
      email:'',
      displayPicture:'assets/images/programming-background-with-person-working-with-codes-computer_23-2150010136.avif',
      introVideo:'assets/images/programming-background-with-person-working-with-codes-computer_23-2150010136.avif',
      selfDescription:'hi guys i am blah blah blah hi guys i am blah blah blah hi guys i am blah blah blah hi guys i am blah blah blah hi guys i am blah blah blah',
    },
    {
      id:1,
      name:'Shanu',
      designation:'Public-Speaker',
      email:'',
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
    this._service.getTeachersByCourse(this.subjectInfo).subscribe({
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

  checkModal(teacherName:string): void {
    this.chosenTeacherName=teacherName;
    if (this.selectedCourseOptions.length === 0) {
      this.alert.showEmptyOptionsToast();
    }
  }

  knowTeacher(teacher: AboutTeacher): void {
    this.selectedTeacher = teacher;
  }
}
