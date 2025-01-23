import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Teacher } from '../interfaces/Teacher';
import { Observable } from 'rxjs';
import { Student } from '../interfaces/Student';
import { Form } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private addTeacherUrl = 'https://localhost:7169/api/Teacher/AddTeacher';
  private getAllTeacherUrl = 'https://localhost:7169/api/Teacher/GetAllTeacher';
  private deleteTeacherUrl = 'https://localhost:7169/api/Teacher/DeleteTeacher';
  private addStudentUrl = 'https://localhost:7169/api/Student/AddStudent';
  private getAllStudentUrl = 'https://localhost:7169/api/Student/GetAllStudents';
  private deleteStudentUrl = 'https://localhost:7169/api/Student/DeleteStudent';
  private updateTeacherUrl = 'https://localhost:7169/api/Teacher/UpdateTeacher';

  constructor(private http: HttpClient) { }

  AddTeacher(teacherDetails:FormData):Observable<any>
  {
    console.log(teacherDetails);
    //const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.addTeacherUrl, teacherDetails);
    //return this.http.post(this.addTeacherUrl, teacherDetails, { headers });
  }

  GetAllTeachers():Observable<Teacher[]>
  {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    //return this.http.get<Teacher[]>(this.getAllTeacherUrl, { headers });
    return this.http.get<Teacher[]>(this.getAllTeacherUrl);
  }

  DeleteTeacherById(teacherId:string):Observable<any>
  {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const params = new HttpParams().set('id', teacherId.toString());
    return this.http.delete(this.deleteTeacherUrl, { headers, params });
  }

  AddStudent(studentDetails:Student):Observable<any>
  {
    debugger;
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.addStudentUrl, studentDetails, { headers });
  }

  GetAllStudents():Observable<Student[]>
  {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.get<Student[]>(this.getAllStudentUrl);
  }

  DeleteStudentById(studentId:string):Observable<any>
  {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const params = new HttpParams().set('id', studentId.toString());
    return this.http.delete(this.deleteStudentUrl,{headers,params});
  }

  UpdateTeacherById(id: string, teacher: Teacher): Observable<any> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    const url = `${this.updateTeacherUrl}/${id}`; // Append the id to the base URL
    console.log(url,'check');
    return this.http.put(url, teacher, { headers });
  }  
  
}
