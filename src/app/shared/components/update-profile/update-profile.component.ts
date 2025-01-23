import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TokenService } from 'src/app/core/services/token.service';
import { UserDetailsService } from 'src/app/core/services/UserDetails.service';

@Component({
  selector: 'app-update-profile',
  standalone: false,
  templateUrl: './update-profile.component.html',
  styleUrl: './update-profile.component.css'
})
export class UpdateProfileComponent {
  modalsForm!: FormGroup;
  activeModal: 'UpdateProfile' | 'UpdateIntroVideo' | 'UpdatePassword' | null = null;
  isUpdateProfile:boolean=false;
  isUpdateIntroVideo:boolean=false;
  isUpdatePassword:boolean=false;
  constructor(private fb: FormBuilder,private _userService:UserDetailsService,private _token:TokenService) {
    // Initialize the FormGroup
    this.modalsForm = this.fb.group({
      profile: this.fb.group({
        profilePicture: [null, Validators.required], // e.g., file input
      }),
      introVideo: this.fb.group({
        videoLink: ['', [Validators.required, Validators.pattern('https?://.+')]], // Example URL validation
      }),
      UpdatePassword: this.fb.group({
        currentPassword: ['', Validators.required],
        newPassword: ['', [Validators.required, Validators.minLength(8)]],
        confirmPassword: ['', Validators.required],
      }),
    });
  }

  onBoxClick(modalType:'UpdateProfile' | 'UpdateIntroVideo' | 'UpdatePassword')
  {
    this.activeModal=modalType;
  }

  saveChanges(): void {
    if (this.activeModal && this.modalsForm.get(this.activeModal)?.valid) {
      const formData = this.modalsForm.get(this.activeModal)?.value;
      const userEmail = this._token.getUserEmail()??"";
      if(this.activeModal=="UpdatePassword")
      {
        this._userService.UpdateProfilePasswordRequest(userEmail,formData).subscribe({
          next(){

          },
          error()
          {

          }
        })
      }
      console.log(`Saving data for ${this.activeModal}`, formData);
      this.closeModal();
    } else {
      console.log('Form is invalid');
    }
  }

  closeModal(): void {
    this.activeModal = null;
  }

  get updatePasswordForm(): FormGroup {
    return this.modalsForm.get('UpdatePassword') as FormGroup;
  }

}
