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
      UpdateProfile: this.fb.group({
        profilePictureFile: [null, Validators.required], // e.g., file input
      }),
      UpdateIntroVideo: this.fb.group({
        videoLinkFile: ['', Validators.required], // Example URL validation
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
    debugger;
    if (this.activeModal && this.modalsForm.get(this.activeModal)?.valid) {
      const formData = new FormData();
      const userEmail = this._token.getUserEmail() ?? '';
  
      if (this.activeModal === 'UpdatePassword') {
        // Send plain JSON data for password update
        this._userService.UpdateProfilePasswordRequest(userEmail, this.modalsForm.get(this.activeModal)?.value).subscribe({
          next() {
            console.log('Password updated successfully');
          },
          error() {
            console.error('Error updating password');
          },
        });
      } 
      else if (this.activeModal === 'UpdateProfile') {
        // Get the file from the form
        const file = this.updateProfileForm.get('profilePictureFile')?.value;
  
        if (file) {
          formData.append('profilePictureFile', file, file.name);
          formData.append('userEmail', userEmail);
  
          this._userService.UpdateProfilePicture(formData).subscribe({
            next() {
              console.log('Profile picture updated successfully');
            },
            error() {
              console.error('Error updating profile picture');
            },
          });
        } else {
          console.warn('No file selected');
        }
      }
      else if (this.activeModal === 'UpdateIntroVideo') {
        // Get the file from the form
        const file = this.updateProfileVideoForm.get('videoLinkFile')?.value;
  
        if (file) {
          formData.append('profileVideoFile', file, file.name);
          formData.append('userEmail', userEmail);
  
          this._userService.UpdateProfileVideo(formData).subscribe({
            next() {
              console.log('Profile picture updated successfully');
            },
            error() {
              console.error('Error updating profile picture');
            },
          });
        } else {
          console.warn('No file selected');
        }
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

  onImageLoad(event: Event): void {
    const input = event.target as HTMLInputElement;
  
    if (!input.files || input.files.length === 0) {
      console.error('No file selected.');
      return;
    }
  
    const file = input.files[0];
    const allowedFormats = ['image/jpeg', 'image/png', 'image/jpg'];
    const maxFileSize = 5 * 1024 * 1024; // 5MB in bytes
  
    if (!allowedFormats.includes(file.type)) {
      alert('Only JPEG and PNG images are allowed.');
      input.value = ''; // Clear the input
      return;
    }
  
    if (file.size > maxFileSize) {
      alert('File size must not exceed 5MB.');
      input.value = ''; // Clear the input
      return;
    }

    if (file) {
      this.updateProfileForm.patchValue({
        profilePictureFile: file
      });
    }    
  }
  onVideoLoad(event: Event): void {
    debugger;
    const input = event.target as HTMLInputElement;
  
    if (!input.files || input.files.length === 0) {
      console.error('No file selected.');
      return;
    }
  
    const file = input.files[0];
    const allowedFormats = ['video/mp4', 'video/webm', 'video/ogg'];
    const maxFileSize = 5 * 1024 * 1024; // 5MB in bytes
  
    if (!allowedFormats.includes(file.type)) {
      alert('Only JPEG and PNG images are allowed.');
      input.value = ''; // Clear the input
      return;
    }
  
    if (file.size > maxFileSize) {
      alert('File size must not exceed 5MB.');
      input.value = ''; // Clear the input
      return;
    }

    if (file) {
      this.updateProfileVideoForm.patchValue({
        videoLinkFile: file
      });
    }    
  }

  get updatePasswordForm(): FormGroup {
    return this.modalsForm.get('UpdatePassword') as FormGroup;
  }
  get updateProfileForm(): FormGroup {
    return this.modalsForm.get('UpdateProfile') as FormGroup;
  }
  get updateProfileVideoForm(): FormGroup {
    return this.modalsForm.get('UpdateIntroVideo') as FormGroup;
  }

}
