import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TeacherComponent } from '../../teacher/teacher.component';
import { DashboardComponent } from '../../dashboard/dashboard.component';
import { StudentComponent } from '../../student/student.component';
import { adminGuard } from '../../admin.guard';

const routes: Routes = [
  {path:'Dashboard',component:DashboardComponent,canActivate:[adminGuard]},
  {path:'Teachers',component:TeacherComponent},
  {path:'TeachersList',component:TeacherComponent},
  {path:'StudentList',component:StudentComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule { }
