import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class FormPage {
  formGroup: FormGroup;
  flag = false;
  submit() {
    if (this.formGroup.invalid) {
      this.flag = true;
    } else {
      console.log(this.formGroup.value);
      this.flag = false;
    }
  }

  constructor() {
    this.formGroup = new FormGroup({
      name: new FormControl('', [Validators.required, Validators.minLength(2)]),
      email: new FormControl('', [Validators.required, Validators.pattern("^[\\w.]+@(gmail|yahoo|outlook)\\.com$")]),
      password: new FormControl('', [Validators.required, Validators.minLength(8)]),
      phoneNumber: new FormControl('', [Validators.required, Validators.pattern("^(011|012|015|010)\\d{8}$"), Validators.minLength(11), Validators.maxLength(11)])
    })
  }
}
