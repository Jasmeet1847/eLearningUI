import { Component, Input } from '@angular/core';
import { TokenService } from 'src/app/core/services/token.service';

@Component({
  selector: 'app-menubar',
  templateUrl: './menubar.component.html',
  styleUrls: ['./menubar.component.css']
})
export class MenubarComponent 
{
  @Input() userRole!: string;
  isCoursesOpen = false;
  isWhyUsOpen = false;
  isMenuBarOpen = true;
  closedNavbar=false;
  constructor(private _token:TokenService)
  {

  }
  ngOnInit()
  {
  }

  toggleDropdown(menu: string) {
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
