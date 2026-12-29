import { Component, inject } from '@angular/core';
import { Conference } from '../../models/conference';
import { DatePipe, UpperCasePipe, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConferenceDetails } from '../conference-details/conference-details';
import { RouterOutlet } from '@angular/router';
import { ConferenceService } from '../../services/conference-service';

@Component({
  selector: 'app-conference-list',
  imports: [UpperCasePipe, DatePipe, NgClass, FormsModule, ConferenceDetails, RouterOutlet],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  private confService = inject(ConferenceService);
///////////Séance 2 : prosit 1 ////////////////////////////
now! : Date;
searchTerm!:string;
list!:Conference[];
selectedConference : Conference = {
    id:1,
    title: 'Ancienne Conference',
    description: 'Cette conférence est ancienne et ne doit pas être affichée.',
    date: new Date(2026,7,15),
    location: 'Tunis',
    maxParticipants: 40,
    nbParticipants: 35};
ngOnInit() {
  this.now=new Date();
  this.searchTerm = "";
  //initilaisation de la liste

  this.confService.getAllConferences().subscribe(res=>{this.list=res, console.log(res)});
 // this.list = this.list.filter(conference => conference.date > this.now);

}


inscription(conference: Conference) {
  if (conference.nbParticipants < conference.maxParticipants) {
    conference.nbParticipants++;
  } 
}
couleurBouton(conference: Conference) {
    if (conference.maxParticipants - conference.nbParticipants > 20) {
      return 'btn-green';
    } else if (conference.maxParticipants - conference.nbParticipants < 5) {
      return 'btn-red';
    } else {    
      return 'btn-orange';
    }
  }
  selectionnerConference(c:Conference){
  this.selectedConference=c;
  }
}
