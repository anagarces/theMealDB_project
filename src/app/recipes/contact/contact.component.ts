import { Component, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit{

  contact = {
    fullName: '',
    email: '',
    subject: '',
    message: '',
    subscribe: false
  }

//validators
    fullNameControl = new FormControl('', Validators.required);
    emailControl = new FormControl('', [Validators.required, Validators.email]);
    subjectControl = new FormControl('', [Validators.required])
    
    constructor(){}

    ngOnInit(): void{};


  sendForm() {
    console.log("Data Form:", JSON.stringify(this.contact, null, 2));
  }

  cancel() {
    this.contact = { fullName: '', email: '', subject: '', message: '', subscribe: false };
    console.log("Form reset!");
  }

}
