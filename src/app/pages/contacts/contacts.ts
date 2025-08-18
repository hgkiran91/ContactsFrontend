import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Master } from '../../services/master';

@Component({
  selector: 'app-contacts',
  imports: [ReactiveFormsModule],
  templateUrl: './contacts.html',
  styleUrl: './contacts.css'
})
export class Contacts implements OnInit {

  http = inject(HttpClient);
  contactsArray: any[] = [];
  masterService = inject(Master);

  contactForm: FormGroup = new FormGroup({
    id: new FormControl(0),
    name: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    contact: new FormControl('', [Validators.required, Validators.minLength(10), Validators.maxLength(14)])
  })

  constructor() {
    this.getContacts();
  }

  ngOnInit(): void {
    // this.getContacts();
  }

  getContacts() {
    this.masterService.getApi("/contacts/","").subscribe({
      // this.http.get("http://localhost:8001/api/v1/contacts/").subscribe({
      next: (response: any) => {
        // console.log("Contacts Data: ", response.data);
        this.contactsArray = response.data
        // debugger;
      }, error: (error) => {
        // debugger;
        alert(`Error: ${error.error}`);
      }
    })
  }

  onEdit(item: any) {
    console.log("Item: ", item);
    this.contactForm.setValue({
      id: item.id,
      name: item.name,
      email: item.email,
      contact: item.contact
    });

  }

  onUpdate(contactData: any) {
    const UpdatedContactData = contactData.value;
    // const url = "http://localhost:8001/api/v1/contacts/" + UpdatedContactData.id;
    this.masterService.updateApi("/contacts/", UpdatedContactData.id, UpdatedContactData).subscribe({
      // this.http.put(url, UpdatedContactData).subscribe({
      next: (response: any) => {
        this.getContacts();
        this.contactForm.reset();
        this.contactForm.setValue({
          id: 0,
          name: "",
          email: "",
          contact: ""
        });
      }, error: (error) => {
        alert(error.error);
      }
    })
  }

  onReset() {
    this.contactForm.setValue({
      id: 0,
      name: "",
      email: "",
      contact: ""
    });
  }

  onDelete(contactId: number) {
    console.log("Contact Id: ", contactId);
    this.masterService.deleteApi("/contacts/", contactId).subscribe({
      // this.http.delete("http://localhost:8001/api/v1/contacts/" + contactId).subscribe({
      next: (response: any) => {
        alert("Message: Deleted Contact!");
        this.getContacts();
      }, error: (error) => {
        alert(error.error);
      }
    })
  }

  onSaveContact() {
    const contacts = this.contactForm.value;
    this.masterService.postApi("/contacts/create", contacts).subscribe({
      // this.http.post("http://localhost:8001/api/v1/contacts/create", contacts).subscribe({
      next: (response: any) => {
        alert(`Message: ${response.message}`);
        this.getContacts();
        this.contactForm.reset();
        this.contactForm.setValue({
          id: 0,
          name: "",
          email: "",
          contact: ""
        });
      }, error: (error) => {
        alert(error.error)
      }
    })
  }

}
