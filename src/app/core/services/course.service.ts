import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { AboutTeacher } from '../interfaces/about-teacher';
import { BooksessionModal } from '../interfaces/booksession-modal';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CourseService {

  bookSessionUrl:string='https://localhost:7169';
  constructor(private http:HttpClient) { }
  BookSession(demoObj:BooksessionModal)
  {
    console.log("hitt");
    return this.http.post<boolean>(this.bookSessionUrl + '/api/Demo/ProcessDemo', demoObj, {
      headers: { 'Content-Type': 'application/json' }
  });
  
  }
  getTeachersByCourse(subject:string):Observable<AboutTeacher[]>
  {
    return of([]);
  }
}
