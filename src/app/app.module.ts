import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LandingPageModule } from './landing-page/landing-page/landing-page.module';
import { PublicSpeakingComponent } from './landing-page/courses/public-speaking/public-speaking.component';
import { BookSessionComponent } from './landing-page/courses/common-modal/book-session/book-session.component';
import { ReactiveFormsModule } from '@angular/forms';
import { TakeTestComponent } from './landing-page/courses/common-modal/take-test/take-test/take-test.component';
import { ConductTestComponent } from './landing-page/courses/common-modal/conduct-test/conduct-test/conduct-test.component';
import { MenubarComponent } from './shared/components/menubar/menubar.component';
import { CrashCourseComponent } from './landing-page/courses/crash-course/crash-course.component';
import { KnowTeacherComponent } from './landing-page/courses/common-modal/know-teacher/know-teacher.component';
import { HttpClientModule } from '@angular/common/http';
import { ScienceCourseComponent } from './landing-page/courses/science-course/science-course/science-course.component';
import { FullStackCourseComponent } from './landing-page/courses/fullstack-development/full-stack-course/full-stack-course.component';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    HttpClientModule 
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
