import { Injectable } from '@angular/core';
import { Router, TitleStrategy } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CalculateScoreService {

  constructor(private router: Router,private http: HttpClient) { }
  score:number=0;
  serverUrl = 'https://your-server-url/api/saveStudentInfo';
  checkScore(selectedAnswers:any,correctAnswers:any)
  {
    this.score=0;
    for (let key in correctAnswers) {
      if(selectedAnswers[key] === correctAnswers[key]) 
      {
        this.score += 1;
      }
    }
    //save and redirectto take-test page based on respective course
    console.log(this.score);
    sessionStorage.setItem('Test-Score',this.score.toString());
    this.saveUserTestInfo().subscribe({
      next:(response)=>{
        console.log('User test info saved successfully:', response);
        this.router.navigate(['PublicSpeaking']);
      },
      error:(error)=>{
        console.error('Error saving user test info:', error);
      }
    });

  }
  saveUserTestInfo(): Observable<any>
  {
    // Retrieve student-info from sessionStorage
    const studentInfo = sessionStorage.getItem('Student-Info');
    if (!studentInfo) {
      console.error('No student info found in sessionStorage');
      return of({ error: 'No student info found in sessionStorage' });
    }

    const studentInfoObject = JSON.parse(studentInfo);
    return this.http.post(this.serverUrl, studentInfoObject, {
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      })
    });

  }
}
