import { Component, OnInit } from '@angular/core';
import { AboutTeacher } from 'src/app/core/interfaces/about-teacher';
import { CourseService } from 'src/app/core/services/course.service';
import { SweetalertService } from 'src/app/core/services/sweetalert.service';

@Component({
  selector: 'app-public-speaking',
  templateUrl: './public-speaking.component.html',
  styleUrls: ['./public-speaking.component.css']
})
export class PublicSpeakingComponent implements OnInit {
  subject:string="PublicSpeaking";
  selectedTeacher: AboutTeacher | null = null;
  chosenTeacherName?:string;
  chosenTeacherEmail?:string;
  testScore: string | null = sessionStorage.getItem('Test-Score');
  teacherList:AboutTeacher[]=[
    {
      id:1,
      name:'Jasmeet',
      designation:'Public-Speaker',
      email:'jasmeetbalyan007@gmail.com',
      displayPicture:'assets/images/programming-background-with-person-working-with-codes-computer_23-2150010136.avif',
      introVideo:'assets/images/programming-background-with-person-working-with-codes-computer_23-2150010136.avif',
      selfDescription:'hi guys i am blah blah blah hi guys i am blah blah blah hi guys i am blah blah blah hi guys i am blah blah blah hi guys i am blah blah blah',
    },
    {
      id:1,
      name:'Tarannum',
      designation:'Public-Speaker',
      email:'jasmeetbalyan007@gmail.com',
      displayPicture:'assets/images/programming-background-with-person-working-with-codes-computer_23-2150010136.avif',
      introVideo:'assets/images/programming-background-with-person-working-with-codes-computer_23-2150010136.avif',
      selfDescription:'hi guys i am blah blah blah hi guys i am blah blah blah hi guys i am blah blah blah hi guys i am blah blah blah hi guys i am blah blah blah',
    },
    {
      id:1,
      name:'Shanu',
      designation:'Public-Speaker',
      email:'tarannum@gmail.com',
      displayPicture:'assets/images/programming-background-with-person-working-with-codes-computer_23-2150010136.avif',
      introVideo:'assets/images/programming-background-with-person-working-with-codes-computer_23-2150010136.avif',
      selfDescription:'hi guys i am blah blah blah hi guys i am blah blah blah hi guys i am blah blah blah hi guys i am blah blah blah hi guys i am blah blah blah',
    }
  ]
  teacherDynamicList: AboutTeacher[] = [];   //use this property instead of teacherList when backend work is done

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
        this.teacherDynamicList = response;
      },
      error: (error) => {
        console.error('Error fetching teachers:', error);
      }
    });
  }

  isTestTaken(teacherName:string,teacherEmail:string): void {
    this.chosenTeacherName=teacherName;
    this.chosenTeacherEmail=teacherEmail;
    console.log(this.chosenTeacherEmail);
    if (this.testScore === null) {
      this.alert.showFailureToast();
    }
  }

  knowTeacher(teacher: AboutTeacher): void {
    this.selectedTeacher = teacher;
  }
}
