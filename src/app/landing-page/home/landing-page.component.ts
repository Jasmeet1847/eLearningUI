import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-landing-page',
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.css']
})
export class LandingPageComponent implements OnInit {
  teachers = [
    { name: 'Tarannum', role: 'Web Developer', image: 'assets/images/ScienceCourse.png', description: 'Hi all, I am an engineer, here to help you out. Come let us all grow together.' },
    { name: 'Tarannum', role: 'Web Developer', image: 'assets/images/ScienceCourse.png', description: 'Hi all, I am an engineer, here to help you out. Come let us all grow together.' },
    { name: 'Tarannum', role: 'Web Developer', image: 'assets/images/ScienceCourse.png', description: 'Hi all, I am an engineer, here to help you out. Come let us all grow together.' },
    { name: 'Tarannum', role: 'Web Developer', image: 'assets/images/ScienceCourse.png', description: 'Hi all, I am an engineer, here to help you out. Come let us all grow together.' },
    { name: 'Tarannum', role: 'Web Developer', image: 'assets/images/ScienceCourse.png', description: 'Hi all, I am an engineer, here to help you out. Come let us all grow together.' }
    // Add more teacher objects here...
  ];

  visibleTeachers:any = [];
  currentIndex = 0;
  itemsPerPage = 3;

  ngOnInit() {
    this.updateVisibleTeachers();
  }

  updateVisibleTeachers() {
    this.visibleTeachers = this.teachers.slice(this.currentIndex, this.currentIndex + this.itemsPerPage);
  }

  nextSet() {
    if (this.currentIndex + this.itemsPerPage < this.teachers.length) {
      this.currentIndex += this.itemsPerPage;
      this.updateVisibleTeachers();
    }
  }

  prevSet() {
    if (this.currentIndex - this.itemsPerPage >= 0) {
      this.currentIndex -= this.itemsPerPage;
      this.updateVisibleTeachers();
    }
  }
}
