import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthenticatedResponse, LoginDetails } from 'src/app/core/interfaces/UserDetails ';
import { UserDetailsService } from 'src/app/core/services/UserDetails.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent 
{
  loginUsingEmail!:FormGroup;
  isSubmitted:boolean=false;
  constructor(private fb:FormBuilder, private _service:UserDetailsService)
  {
    
  }

  UserSignUp():void
  {
    this.isSubmitted=true;
    if(this.loginUsingEmail.valid)
    {
      const loginDetails:LoginDetails=this.loginUsingEmail.value;
      this._service.UserLogin(loginDetails).subscribe({
        next: (response: AuthenticatedResponse) => {
          const token = response.token;
          localStorage.setItem("jwt", token); 
          //this.invalidLogin = false; 
          //this.router.navigate(["/"]);
        },
        error(err:string)
        {
          console.log(err);
        }
      });
    }
  }

  ngOnInit(): void {
    this.loginUsingEmail = this.fb.group({
      Email: ['', [Validators.required, Validators.email]],
      Password: ['', Validators.required]
    });
  }

}
