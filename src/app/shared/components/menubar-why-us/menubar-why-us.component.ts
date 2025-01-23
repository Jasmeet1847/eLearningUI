import { Component, OnInit } from '@angular/core';
import { TokenService } from 'src/app/core/services/token.service';

@Component({
  selector: 'app-menubar-why-us',
  templateUrl: './menubar-why-us.component.html',
  styleUrls: ['./menubar-why-us.component.css']
})
export class MenubarWhyUsComponent implements OnInit{
  userRole!:string;
  constructor(private _token:TokenService)
  {

  }
  ngOnInit(): void {
    this.userRole=this._token.getUserRole()??'Unknown Role';
  }
  teachers = [
    { name: 'Tarannum', role: 'Web Developer', image: 'assets/images/ScienceCourse.png', description: 'Hi all, I am an engineer, here to help you out. Come let us all grow together.' },
    { name: 'Tarannum', role: 'Web Developer', image: 'assets/images/ScienceCourse.png', description: 'Hi all, I am an engineer, here to help you out. Come let us all grow together.' },
    { name: 'Tarannum', role: 'Web Developer', image: 'assets/images/ScienceCourse.png', description: 'Hi all, I am an engineer, here to help you out. Come let us all grow together.' },
    { name: 'Tarannum', role: 'Web Developer', image: 'assets/images/ScienceCourse.png', description: 'Hi all, I am an engineer, here to help you out. Come let us all grow together.' },
    { name: 'Tarannum', role: 'Web Developer', image: 'assets/images/ScienceCourse.png', description: 'Hi all, I am an engineer, here to help you out. Come let us all grow together.' },
    { name: 'Tarannum', role: 'Web Developer', image: 'assets/images/ScienceCourse.png', description: 'Hi all, I am an engineer, here to help you out. Come let us all grow together.' }
    // Add more teacher objects here...
  ];

}
