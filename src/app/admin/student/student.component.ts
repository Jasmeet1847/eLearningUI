import { Component, OnInit } from '@angular/core';
import { Student } from 'src/app/core/interfaces/Student';
import { AdminService } from 'src/app/core/services/admin.service';

@Component({
  selector: 'app-student',
  standalone: false,
  templateUrl: './student.component.html',
  styleUrl: './student.component.css'
})
export class StudentComponent implements OnInit {

  studentList:Student[]=[];
  updateStudent!:Student;
  constructor(private _db:AdminService)
  {

  }
  ngOnInit(): void {
    this.LoadStudents();
  }

  LoadStudents()
  {
    const cachedStudents=localStorage.getItem('studentsList');
    if(cachedStudents)
    {
      this.studentList=JSON.parse(cachedStudents);;
    }
    else{
      this._db.GetAllStudents().subscribe({
        next: (response) => { // Use an arrow function to maintain context of 'this'
          this.studentList = response;
          localStorage.setItem('studentsList', JSON.stringify(this.studentList));
          console.log(this.studentList);
        },
        error(err:string)
        {
           console.log(err);
        }
      })
    }
  }

  onEdit(student:Student)
  {
    if(student)
    {
      this.updateStudent=student;
    }
  }
  onDelete(studentId:string)
  {
    if(studentId)
    {
      this._db.DeleteStudentById(studentId).subscribe({
        next:(response)=>{
          console.log(response);
        },
        error(err:string)
        {
          console.log(err);
        }
      })

    }
  }

}
