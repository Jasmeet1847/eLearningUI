import { Component, Input, input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthenticatedResponse, LoginDetails } from 'src/app/core/interfaces/UserDetails ';
import { TokenService } from 'src/app/core/services/token.service';
import { UserDetailsService } from 'src/app/core/services/UserDetails.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent 
{
  @Input() userRole!: string;
  userName:string="";
  loginUsingEmail!:FormGroup;
  isSubmitted:boolean=false;
  constructor(private fb:FormBuilder, private _service:UserDetailsService,private _router:Router,private _token:TokenService)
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
          this._token.saveToken(token);
          this._router.navigate(["Dashboard"]);
        },
        error(err:string)
        {
          console.log(err);
        }
      });
    }
  }

  ngOnInit(): void {
    this.userName=this._token.getUserName()??'';
    this.loginUsingEmail = this.fb.group({
      Email: ['', [Validators.required, Validators.email]],
      Password: ['', Validators.required]
    });
  }

  LogOut()
  {
    this._token.clearToken();
    this._router.navigate([""])
  }

}
