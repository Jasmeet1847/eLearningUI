import { NgModule } from '@angular/core';
import { CommonModule, NgIf, NgTemplateOutlet } from '@angular/common';
import { NavbarComponent } from '../components/navbar/navbar.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MenubarComponent } from '../components/menubar/menubar.component';
import { RouterModule } from '@angular/router';
import { MenubarWhyUsComponent } from '../components/menubar-why-us/menubar-why-us.component';
import { FaqComponent } from '../components/faq/faq.component';
import { UpdateProfileComponent } from '../components/update-profile/update-profile.component';



@NgModule({
  declarations: [
    NavbarComponent,
    MenubarComponent,
    MenubarWhyUsComponent,
    FaqComponent,
    UpdateProfileComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule
  ],
  exports: [
    NavbarComponent,
    MenubarComponent,
    FormsModule,
    ReactiveFormsModule,
  ]
})
export class SharedModule { }
