import { Component, Input, OnInit } from '@angular/core';
import { AboutTeacher } from 'src/app/core/interfaces/about-teacher';

@Component({
  selector: 'app-know-teacher',
  templateUrl: './know-teacher.component.html',
  styleUrls: ['./know-teacher.component.css']
})
export class KnowTeacherComponent implements OnInit
{
  @Input() teacher: AboutTeacher | null = null;
  ngOnInit(): void {
  }

}
