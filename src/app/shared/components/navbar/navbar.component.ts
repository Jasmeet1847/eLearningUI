import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent 
{
  loginUsingEmail!:FormGroup;
  constructor(private fb:FormBuilder)
  {
    
  }
  isEmailSignUp:boolean=true;
  ToggleModal():void
  {
    console.log("hii");
    if(this.isEmailSignUp)
    {
      this.isEmailSignUp=false;
    }
    else
    {
      this.isEmailSignUp=true;
    }


  }

  LoginUsingEmail()
  {
    console.log(this.loginUsingEmail.value);
  }

  ngOnInit(): void {
    // Initialize the form in the ngOnInit lifecycle hook
    this.loginUsingEmail = this.fb.group({
      inputEmail: ['', [Validators.required, Validators.email]],
      inputPassword: ['', Validators.required]
    });
  }

}
