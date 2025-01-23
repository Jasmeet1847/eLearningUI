import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AboutTeacher } from '../interfaces/about-teacher';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BooksessionModal, TempTestRegister } from '../interfaces/UserDetails ';
import { Teacher } from '../interfaces/Teacher';

@Injectable({
  providedIn: 'root'
})
export class CourseService {

  bookSessionUrl:string='https://localhost:7169';
  private getTeacherBySubjectUrl = 'https://localhost:7169/api/Teacher/GetTeachersBySubject';
  private saveTestInfoUrl = 'https://localhost:7169/api/Student/SaveTestRegistrationDetails';
  constructor(private http:HttpClient) { }
  BookSession(demoObj:BooksessionModal)
  {
    console.log("hitt");
    return this.http.post<boolean>(this.bookSessionUrl + '/api/Demo/ProcessDemo', demoObj, {
      headers: { 'Content-Type': 'application/json' }
  });
  
  }
  getTeachersBySubject(subject:string):Observable<Teacher[]>
  {
    const url = `${this.getTeacherBySubjectUrl}/${subject}`;
    return this.http.get<Teacher[]>(url);
  }
  saveTestRegistrationDetails(studentInfo:TempTestRegister):Observable<any>
  {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.saveTestInfoUrl, studentInfo, { headers });

  }
}
