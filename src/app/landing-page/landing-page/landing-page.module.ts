import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LandingPageComponent } from '../home/landing-page.component';
import { NavbarComponent } from 'src/app/shared/components/navbar/navbar.component';
import { SharedModule } from 'src/app/shared/shared/shared.module';
import { PublicSpeakingComponent } from '../courses/public-speaking/public-speaking.component';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BookSessionComponent } from '../courses/common-modal/book-session/book-session.component';
import { TakeTestComponent } from '../courses/common-modal/take-test/take-test/take-test.component';
import { ConductTestComponent } from '../courses/common-modal/conduct-test/conduct-test/conduct-test.component';
import { CrashCourseComponent } from '../courses/crash-course/crash-course.component';
import { KnowTeacherComponent } from '../courses/common-modal/know-teacher/know-teacher.component';
import { ScienceCourseComponent } from '../courses/science-course/science-course/science-course.component';
import { FullStackCourseComponent } from '../courses/fullstack-development/full-stack-course/full-stack-course.component';



@NgModule({
  declarations: [
    LandingPageComponent,
    PublicSpeakingComponent,
    BookSessionComponent,
    TakeTestComponent,
    ConductTestComponent,
    CrashCourseComponent,
    KnowTeacherComponent,
    ScienceCourseComponent,
    FullStackCourseComponent
  ],
  imports: [
    RouterModule,
    CommonModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule
  ]
})
export class LandingPageModule { }
