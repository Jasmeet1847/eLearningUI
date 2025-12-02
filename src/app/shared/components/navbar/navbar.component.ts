import { Component, Input, input } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthenticatedResponse, LoginDetails } from 'src/app/core/interfaces/UserDetails ';
import { LoadingService } from 'src/app/core/services/loading.service';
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
  constructor(private fb:FormBuilder, private _service:UserDetailsService,private _router:Router,private _token:TokenService,private _loader:LoadingService)
  {
    
  }

  UserSignUp():void
  {
    this._loader.loadingOn();
    this.isSubmitted=true;
    if(this.loginUsingEmail.valid)
    {
      const loginDetails:LoginDetails=this.loginUsingEmail.value;
      this._service.UserLogin(loginDetails).subscribe({
        next: (response: AuthenticatedResponse) => {
          debugger;
          const token = response.token;
          this._token.saveToken(token);
          this._router.navigate(["Dashboard"]);
          this._loader.loadingOff();
        },
        error: (error) => {
          this._loader.loadingOff();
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
    this._loader.loadingOn();
    this._token.clearToken();
    this._router.navigate([""]).then(()=>{
      this._loader.loadingOff();
    }).catch(()=>{
      this._loader.loadingOff();
    });
  }
}
