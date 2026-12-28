import { Component, model, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ChampNom } from '../champ-nom/champ-nom';

export interface Contact {
  email: string;
  nom: string;
}

@Component({
  selector: 'app-formulaire',
  standalone: true,
  imports: [FormsModule, ChampNom],
  templateUrl: './formulaire.html',
  styleUrl: './formulaire.css',
})
export class Formulaire {
  email = signal('');
  nom = model('');
  envoye = output<Contact>();

  envoyer() {
    this.envoye.emit({ email: this.email(), nom: this.nom() });
  }

  effacer() {
    this.email.set('');
    this.nom.set('');
  }
}