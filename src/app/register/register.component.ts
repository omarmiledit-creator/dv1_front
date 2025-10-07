import { AuthService } from './../services/auth.service';
import { User } from './../model/User.model';

import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';


@Component({
  selector: 'app-register',
  imports: [FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',

})
export class RegisterComponent {
public user = new User();
confirmPassword?:string;
myForm!: FormGroup;
err:any;
loading:boolean = false;
constructor(private formBuilder: FormBuilder,private authService : AuthService,private router : Router) { }
ngOnInit(): void {
this.myForm = this.formBuilder.group({
username : ['', [Validators.required]],
email : ['', [Validators.required, Validators.email]],
password : ['', [Validators.required, Validators.minLength(6)]],
confirmPassword : ['', [Validators.required]]
} );
}
onRegister()
{
  this.loading=true;
this.authService.registerUser(this.user).subscribe({
next:(res)=>{

  this. authService.setRegistredUser(this.user);
//this.toastr.success('veillez confirmer votre email', 'Confirmation');
this.loading=false;
this.router.navigate(["/verifEmail"]);
},
error:(err:any)=>{
  this.loading=false;
if(err.errorCode=="USER_EMAIL_ALREADY_EXISTS"){
this.err= "Email already used";
}
}
}
)
}
}
