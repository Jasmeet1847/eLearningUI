import { Component, OnInit } from '@angular/core';
import { LoadingService } from 'src/app/core/services/loading.service';
import { TokenService } from 'src/app/core/services/token.service';

@Component({
  selector: 'app-landing-page',
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.css']
})
export class LandingPageComponent implements OnInit {
  userRole!:string;
  currentIndex:number=0;
  showReviews: boolean = false;
  isActive:boolean=true;
  constructor(private _token:TokenService,private _loader:LoadingService)
  {

  }
  reviewsCarousel=[
    { img: 'assets/images/ScienceCourse.png', comment: 'The science classes have completely changed how I feel about the subject. The teacher makes even the hardest topics easy to understand!',name:'-Jai singh(class 12th student)'},
    { img: 'assets/images/PublicSpeaking.png', comment: 'My son has gained so much confidence since he started the public speaking course. He used to be very shy but now speaks up in class and even at home!' , name:'-Neelam Rohal(Ishaans mother)'},
    { img: 'assets/images/ScienceCourse.png', comment: 'I love the flexibility of the online classes. It allows me to balance my studies and other activities. The teachers are super helpful too!' , name:'-Prince Lathwal (MBA Student)'},
    { img: 'assets/images/ScienceCourse.png', comment: 'As a parent, I’m really happy with how engaged my daughter has become in learning. The courses are well-structured, and she looks forward to each session.' , name:'-Kavita(Vigyats mother)'},
    { img: 'assets/images/ScienceCourse.png', comment: 'The math lessons here are amazing! I’ve finally started getting good grades and even help my friends with homework now.', name:'-Kavya(class 10th student)'}
  ]

   quotes = [
    { text: "Investment in knowledge pays best interest", author: "Benjamin Franklin" },
    { text: "The roots of education are bitter, but the fruit it bears is sweet.", author: "Aristotle" },
    { text: "Beautiful thing about learning is that no one can take it away from you.", author: "Warren Buffett" },
    { text: "Knowledge is the only treasure that grows as you share it with others.", author: "Unknown" }
  ];

  randomQuote = this.quotes[Math.floor(Math.random() * this.quotes.length)];

  ngOnInit() {
    this.userRole = this._token.getUserRole() ?? 'Unknown Role';
  }

  goToReview(index:number)
  {
    this.currentIndex=index;
  }

  toggleReviews() {
    this.showReviews = !this.showReviews;
  }

}
