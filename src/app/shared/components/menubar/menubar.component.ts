import { Component } from '@angular/core';

@Component({
  selector: 'app-menubar',
  templateUrl: './menubar.component.html',
  styleUrls: ['./menubar.component.css']
})
export class MenubarComponent 
{
  isCoursesOpen = false;
  isWhyUsOpen = false;

  toggleDropdown(menu: string) {
    console.log(menu);
    if (menu === 'courses') {
      this.isCoursesOpen = !this.isCoursesOpen;
      console.log(this.isCoursesOpen);
    } else if (menu === 'whyus') {
      this.isWhyUsOpen = !this.isWhyUsOpen;
    }
  }

}
