import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { CalculateScoreService } from 'src/app/core/services/calculate-score.service';
import { SweetalertService } from 'src/app/core/services/sweetalert.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-conduct-test',
  templateUrl: './conduct-test.component.html',
  styleUrls: ['./conduct-test.component.css']
})
export class ConductTestComponent {
  constructor(private route: ActivatedRoute,private fb:FormBuilder, private calculateScore:CalculateScoreService, private alerts:SweetalertService) 
  { }

   studentAge!:number;
   courseName!:string;
   saveResponses!:FormGroup;
   selectedAnswers!:any;
   calculatedScore:number=0;
   answersSet1:any = { 
    option1 : "a", 
    option2 : "a", 
    option3 : "a", 
    option4 : "a"
}
answersSet2:any = { 
  option1 : "a", 
  option2 : "a", 
  option3 : "a", 
  option4 : "a"
}
answersSet3:any = { 
  option1 : "d", 
  option2 : "d", 
  option3 : "d", 
  option4 : "d"
}
answersSet4:any = { 
  option1 : "a", 
  option2 : "d", 
  option3 : "a", 
  option4 : "a",
  option5 : "a"
}



  SubmitTest()
  {
    console.log(this.saveResponses.value);
    this.selectedAnswers=this.saveResponses.value;
    
    if(this.studentAge>=7 && this.studentAge<=10)
    {
      this.calculateScore.checkScore(this.selectedAnswers,this.answersSet1);
    }
    else if(this.studentAge>=11 && this.studentAge<=15)
    {
      this.calculateScore.checkScore(this.selectedAnswers,this.answersSet2);
    }
    else if(this.studentAge>=16 && this.studentAge<=20)
    {
      this.calculateScore.checkScore(this.selectedAnswers,this.answersSet3);
    }
    else
    {
      this.calculateScore.checkScore(this.selectedAnswers,this.answersSet4);
    }
    
    this.alerts.showToast();

  }

  ngOnInit(): void 
  {
    console.log("conductlund");
    this.route.params.subscribe(params => {
      this.studentAge = params['age'];
      console.log('Student Age:', this.studentAge);
    });

    this.route.url.subscribe(urlSegments => {
      if (urlSegments.length > 1) {
        this.courseName = urlSegments[0].path;
        console.log('Course Name:', this.courseName);
      }
    });
    this.saveResponses=this.fb.group({
      option1:['',Validators.required],
      option2:['',Validators.required],
      option3:['',Validators.required],
      option4:['',Validators.required],
      option5:['',Validators.required]
    });
  }

  
}
