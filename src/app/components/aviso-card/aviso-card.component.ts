import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonCard, 
  IonCardHeader, 
  IonCardTitle, 
  IonCardSubtitle, 
  IonCardContent,
  IonImg,
  IonFooter,
  IonToolbar,
  IonButtons,
  IonButton,
  IonIcon,
  ModalController
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { trashOutline } from 'ionicons/icons';
import { Aviso } from '../../models/aviso';
import { ConfirmModalComponent } from '../confirm-modal/confirm-modal.component';
import { FechaFormatoPipe } from '../../pipes/fecha-formato-pipe';

@Component({
  selector: 'app-aviso-card',
  templateUrl: './aviso-card.component.html',
  styleUrls: ['./aviso-card.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonImg,
    IonFooter,
    IonToolbar,
    IonButtons,
    IonButton,
    IonIcon,
    FechaFormatoPipe
  ]
})
export class AvisoCardComponent {
  @Input() aviso!: Aviso;
  @Output() eliminar = new EventEmitter<number>();

  constructor(private modalCtrl: ModalController) {
    addIcons({ trashOutline });
  }

  async confirmarEliminacion() {
    const modal = await this.modalCtrl.create({
      component: ConfirmModalComponent,
      componentProps: {
        titulo: 'Confirmar Eliminación',
        mensaje: '¿Estás seguro de que quieres eliminar este aviso?',
        avisoTitulo: this.aviso.titulo
      }
    });

    await modal.present();

    const { data } = await modal.onWillDismiss();
    
    if (data && data.confirmado) {
      this.eliminar.emit(this.aviso.id);
    }
  }
}