import { Component, Input, OnInit } from '@angular/core';
import { AboutTeacher } from 'src/app/core/interfaces/about-teacher';
import { Teacher } from 'src/app/core/interfaces/Teacher';

@Component({
  selector: 'app-know-teacher',
  templateUrl: './know-teacher.component.html',
  styleUrls: ['./know-teacher.component.css']
})
export class KnowTeacherComponent implements OnInit
{
  @Input() teacher: Teacher | null = null;
  ngOnInit(): void {
  }
  toggleVideo(event: Event) {
    // const video = event.target as HTMLVideoElement;
    // if (video.paused) {
    //     video.play();
    // } else {
    //     video.pause();
    // }
  }



}
