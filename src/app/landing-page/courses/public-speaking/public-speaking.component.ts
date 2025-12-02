import { Component, OnInit } from '@angular/core';
import { AboutTeacher } from 'src/app/core/interfaces/about-teacher';
import { Teacher } from 'src/app/core/interfaces/Teacher';
import { CourseService } from 'src/app/core/services/course.service';
import { LoadingService } from 'src/app/core/services/loading.service';
import { SweetalertService } from 'src/app/core/services/sweetalert.service';
import { TokenService } from 'src/app/core/services/token.service';

@Component({
  selector: 'app-public-speaking',
  templateUrl: './public-speaking.component.html',
  styleUrls: ['./public-speaking.component.css']
})
export class PublicSpeakingComponent implements OnInit {
  userRole!:string;
  selectedCourseOptions: string[] = [];
  selectedTeacher: Teacher | null = null;
  teacherDynamicList: Teacher[] = [];
  chosenTeacherName?:string;
  subjectInfo: string = "PublicSpeaking";
  options: string[] = ['Debate', 'Mathematics', 'Science', 'History'];

  constructor(
    private alert: SweetalertService,
    private _service: CourseService,
    private _token:TokenService,
    private _loader:LoadingService
  ) {}

  ngOnInit(): void {
    this.fetchTeachers();
    this.userRole = this._token.getUserRole() ?? 'Unknown Role';
    console.log(this.userRole,'from p');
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
    console.log(this.selectedTeacher,'wowzie');
  }
}
