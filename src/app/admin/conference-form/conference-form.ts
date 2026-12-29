
import { Component, inject} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Validators, FormBuilder } from '@angular/forms';
@Component({
  selector: 'app-conference-form',
  imports: [ReactiveFormsModule],
  templateUrl: './conference-form.html',
  styleUrl: './conference-form.css',
})
export class ConferenceForm {
f = new FormGroup({
  title: new FormControl('',[Validators.required,Validators.minLength(5)]),
  description: new FormControl('',Validators.required)})
private fb= inject(FormBuilder);
f2 = this.fb.group({
  title: ['',[Validators.required,Validators.minLength(5)]],
  description: ['',[Validators.required]]})


get title() {
  return this.f.get('title');
}
get description() {
  return this.f.get('description');
}

}