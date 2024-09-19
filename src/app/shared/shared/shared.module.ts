import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../components/navbar/navbar.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MenubarComponent } from '../components/menubar/menubar.component';



@NgModule({
  declarations: [
    NavbarComponent,
    MenubarComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule
  ],
  exports: [
    NavbarComponent,
    MenubarComponent
  ]
})
export class SharedModule { }
