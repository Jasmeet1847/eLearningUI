import { Component, OnInit } from '@angular/core';
import { Teacher } from 'src/app/core/interfaces/Teacher';
import { AdminService } from 'src/app/core/services/admin.service';
import { SweetalertService } from 'src/app/core/services/sweetalert.service';

@Component({
  selector: 'app-teacher',
  standalone: false,
  templateUrl: './teacher.component.html',
  styleUrl: './teacher.component.css'
})
export class TeacherComponent implements OnInit {
  teacherList: any[] = [];
  updateTeacher!:Teacher;
  isShowTeacherList:boolean=true;
  isTeacherListLoaded=false;

  constructor(private _db:AdminService,private alerts:SweetalertService )
  {

  }

  ngOnInit(): void {
    this.loadTeacher();
  }

  loadTeacher()
  {
    const cachedTeachers = localStorage.getItem('teachersList');
    if (cachedTeachers) {
      this.teacherList = JSON.parse(cachedTeachers);
    }
    else{
      this._db.GetAllTeachers().subscribe({
        next: (response) => {
          this.teacherList = response;
          this.isTeacherListLoaded=true;
        },
        error(err:string)
        {
           console.log(err);
        }
      })
    }
  }

  onDelete(teacherId:string)
  {
     if(teacherId)
     {
       this._db.DeleteTeacherById(teacherId).subscribe({
        next: (response:string) => {
          this.alerts.showSuccessToast('Teacher Deleted');
        },
        error(response)
        {
          console.log(response);
        }
       })
     }
  }

  onEdit(updatedTeacher:Teacher)
  {
    if(updatedTeacher)
    {
      this.isShowTeacherList=false;
      this.updateTeacher=updatedTeacher;
    }
  }

}
