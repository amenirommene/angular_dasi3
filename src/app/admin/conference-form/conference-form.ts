
import { Component, inject} from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Validators, FormBuilder } from '@angular/forms';
import { ConferenceService } from '../../services/conference-service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-conference-form',
  imports: [ReactiveFormsModule],
  templateUrl: './conference-form.html',
  styleUrl: './conference-form.css',
})
export class ConferenceForm {
  private http=inject(ConferenceService);
  private _router = inject(Router);
f = new FormGroup({
  title: new FormControl('',[Validators.required,Validators.minLength(5)]),
  description: new FormControl('',Validators.required)})
private fb= inject(FormBuilder);
f2 = this.fb.group({
  title: ['',[Validators.required,Validators.minLength(5)]],
  description: ['',[Validators.required]]})

add(){
  console.log(this.f.value);
  this.http.addConference(this.f.value).subscribe(()=>this._router.navigateByUrl("conferences"));

}
get title() {
  return this.f.get('title');
}
get description() {
  return this.f.get('description');
}

}