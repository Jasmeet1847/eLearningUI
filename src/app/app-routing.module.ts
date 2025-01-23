import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { LandingPageComponent } from './landing-page/home/landing-page.component';
import { PublicSpeakingComponent } from './landing-page/courses/public-speaking/public-speaking.component';
import { TakeTestComponent } from './landing-page/courses/common-modal/take-test/take-test/take-test.component';
import { ConductTestComponent } from './landing-page/courses/common-modal/conduct-test/conduct-test/conduct-test.component';
import { CrashCourseComponent } from './landing-page/courses/crash-course/crash-course.component';
import { ScienceCourseComponent } from './landing-page/courses/science-course/science-course/science-course.component';
import { FullStackCourseComponent } from './landing-page/courses/fullstack-development/full-stack-course/full-stack-course.component';
import { MenubarWhyUsComponent } from './shared/components/menubar-why-us/menubar-why-us.component';
import { FaqComponent } from './shared/components/faq/faq.component';
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { UpdateProfileComponent } from './shared/components/update-profile/update-profile.component';

const routes: Routes = [
  {path:'',component:LandingPageComponent},
  {path:'PublicSpeaking',component:PublicSpeakingComponent},
  {path:'TakeTest',component:ConductTestComponent},
  {path:'CrashCourse',component:CrashCourseComponent},
  {path:'ScienceCourse',component:ScienceCourseComponent},
  {path:'FullStackCourse',component:FullStackCourseComponent},
  {path:'WhyUs',component:MenubarWhyUsComponent},
  {path:'Faq',component:FaqComponent},
  {path:'UpdateProfile',component:UpdateProfileComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
