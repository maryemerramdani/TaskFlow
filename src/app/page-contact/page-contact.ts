import { Component, signal } from '@angular/core';
import { Contact, Formulaire } from '../formulaire/formulaire';

@Component({
  selector: 'app-page-contact',
  standalone: true,
  imports: [Formulaire],
  templateUrl: './page-contact.html',
  styleUrl: './page-contact.css',
})
export class PageContact {
  nomUtilisateur = signal('');
  dernierEnvoi = signal<Contact | null>(null);

  recevoir(contact: Contact) {
    console.log('Données reçues :', contact);
    this.dernierEnvoi.set(contact);
  }
}