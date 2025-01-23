import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared/shared.module';
import { DashboardComponent } from '../dashboard/dashboard.component';
import { TeacherComponent } from '../teacher/teacher.component';
import { EditentityComponent } from '../editentity/editentity.component';
import { StudentComponent } from '../student/student.component';
import { AdminRoutingModule } from './admin/admin-routing.module';
import { CommonModule } from '@angular/common';



@NgModule({
  declarations: [
    DashboardComponent,
    TeacherComponent,
    StudentComponent,
    EditentityComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    AdminRoutingModule
  ],
  exports:[
    EditentityComponent
  ]
})
export class AdminModule { }
