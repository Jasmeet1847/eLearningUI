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
  isMenuBarOpen = true;
  closedNavbar=false;

  toggleDropdown(menu: string) {
    debugger;
    console.log(menu);
    if (menu === 'courses') {
      this.isCoursesOpen = !this.isCoursesOpen;
      console.log(this.isCoursesOpen);
    } else if (menu === 'whyus') {
      this.isWhyUsOpen = !this.isWhyUsOpen;
    }
  }

  toggleMenubar()
  {
    debugger;
    this.isMenuBarOpen = !this.isMenuBarOpen;
    console.log(this.isMenuBarOpen,'from here');
    this.closedNavbar=this.isMenuBarOpen==false?true:false;
  }

}
