import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-landing-page',
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.css']
})
export class LandingPageComponent implements OnInit {
  currentIndex:number=0;
  learning:string='hi there!';
  showReviews: boolean = false;
  isActive:boolean=true;
  reviewsCarousel=[
    { img: 'assets/images/ScienceCourse.png', comment: 'The science classes have completely changed how I feel about the subject. The teacher makes even the hardest topics easy to understand!',name:'-Jai singh(class 12th student)'},
    { img: 'assets/images/PublicSpeaking.png', comment: 'My son has gained so much confidence since he started the public speaking course. He used to be very shy but now speaks up in class and even at home!' , name:'-Neelam Rohal(Ishaans mother)'},
    { img: 'assets/images/ScienceCourse.png', comment: 'I love the flexibility of the online classes. It allows me to balance my studies and other activities. The teachers are super helpful too!' , name:'-Prince Lathwal (MBA Student)'},
    { img: 'assets/images/ScienceCourse.png', comment: 'As a parent, I’m really happy with how engaged my daughter has become in learning. The courses are well-structured, and she looks forward to each session.' , name:'-Kavita(Vigyats mother)'},
    { img: 'assets/images/ScienceCourse.png', comment: 'The math lessons here are amazing! I’ve finally started getting good grades and even help my friends with homework now.', name:'-Kavya(class 10th student)'}
  ]

  ngOnInit() {
  }

  goToReview(index:number)
  {
    this.currentIndex=index;
  }

  toggleReviews() {
    this.showReviews = !this.showReviews;
    console.log(this.showReviews,'he');
  }

}
