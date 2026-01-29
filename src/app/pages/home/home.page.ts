import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar, 
  IonButton, 
  IonButtons,
  IonIcon,
  IonList,
  IonSpinner,
  AlertController 
} from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { addIcons } from 'ionicons';
import { addOutline, newspaperOutline } from 'ionicons/icons';
import { AvisoCardComponent } from '../../components/aviso-card/aviso-card.component';
import { Aviso } from '../../models/aviso';
import { AvisoService } from '../../services/aviso.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton,
    IonButtons,
    IonIcon,
    IonList,
    IonSpinner,
    RouterLink,
    AvisoCardComponent
  ]
})
export class HomePage implements OnInit {
  avisos: Aviso[] = [];
  cargando = true;

  constructor(
    private avisoService: AvisoService,
    private alertController: AlertController
  ) {
    addIcons({ addOutline, newspaperOutline });
  }

  async ngOnInit() {
    await this.cargarAvisos();
  }

  async ionViewWillEnter() {
    await this.cargarAvisos();
  }

  async cargarAvisos() {
    try {
      this.cargando = true;
      this.avisos = await this.avisoService.obtenerAvisos();
    } catch (error) {
      console.error('Error al cargar avisos:', error);
      await this.mostrarError('Error al cargar los avisos');
    } finally {
      this.cargando = false;
    }
  }

  async eliminarAviso(id: number | undefined) {
    if (!id) return;
    
    try {
      const eliminado = await this.avisoService.eliminarAviso(id);
      
      if (eliminado) {
        this.avisos = this.avisos.filter(aviso => aviso.id !== id);
      }
    } catch (error) {
      console.error('Error al eliminar aviso:', error);
      await this.mostrarError('Error al eliminar el aviso');
    }
  }

  private async mostrarError(mensaje: string) {
    const alert = await this.alertController.create({
      header: 'Error',
      message: mensaje,
      buttons: ['OK']
    });
    
    await alert.present();
  }
}