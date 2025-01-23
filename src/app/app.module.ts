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
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { ScienceCourseComponent } from './landing-page/courses/science-course/science-course/science-course.component';
import { FullStackCourseComponent } from './landing-page/courses/fullstack-development/full-stack-course/full-stack-course.component';
import { LoadingIndicatorComponent } from './shared/components/loading-indicator/loading-indicator.component';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { NgIf, NgTemplateOutlet } from '@angular/common';
import { AuthInterceptor } from './core/interceptors/auth.interceptor';
import { AdminModule } from './admin/admin/admin.module';

@NgModule({
  declarations: [
    AppComponent,
    LoadingIndicatorComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    AdminModule,
    ReactiveFormsModule,
    HttpClientModule,
    NoopAnimationsModule ,
    MatProgressSpinnerModule,
    NgIf,
    NgTemplateOutlet
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
