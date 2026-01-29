import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  FormBuilder, 
  FormGroup, 
  Validators, 
  ReactiveFormsModule 
} from '@angular/forms';
import { 
  IonContent, 
  IonHeader, 
  IonTitle, 
  IonToolbar, 
  IonButton, 
  IonIcon,
  IonItem,
  IonLabel,
  IonInput,
  IonTextarea,
  IonSelect,
  IonSelectOption,
  IonText,
  IonImg,
  IonBackButton,
  IonButtons,
  AlertController,
  NavController 
} from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { addIcons } from 'ionicons';
import { 
  cameraOutline, 
  imageOutline, 
  trashOutline, 
  paperPlaneOutline 
} from 'ionicons/icons';
import { AvisoService } from '../../services/aviso.service';
import { CameraService } from '../../services/camera.service';
import { Aviso } from '../../models/aviso';

@Component({
  selector: 'app-crear-aviso',
  templateUrl: './crear-aviso.page.html',
  styleUrls: ['./crear-aviso.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButton,
    IonIcon,
    IonItem,
    IonLabel,
    IonInput,
    IonTextarea,
    IonSelect,
    IonSelectOption,
    IonText,
    IonImg,
    IonBackButton,
    IonButtons,
  ]
})
export class CrearAvisoPage implements OnInit {
  avisoForm: FormGroup;
  categorias: string[] = [];
  imagenPreview: string | null = null;

  constructor(
    private fb: FormBuilder,
    private avisoService: AvisoService,
    private cameraService: CameraService,
    private alertController: AlertController,
    private navCtrl: NavController
  ) {
    this.avisoForm = this.fb.group({
      titulo: ['', [Validators.required, Validators.minLength(5)]],
      descripcion: ['', [Validators.required, Validators.minLength(20)]],
      categoria: ['', Validators.required]
    });
    
    addIcons({ 
      cameraOutline, 
      imageOutline, 
      trashOutline, 
      paperPlaneOutline 
    });
  }

  async ngOnInit() {
    this.categorias = this.avisoService.obtenerCategorias();
  }

  async tomarFoto() {
    try {
      const imagenBase64 = await this.cameraService.tomarFoto();
      this.imagenPreview = imagenBase64;
    } catch (error) {
      await this.mostrarError('Error al tomar la foto');
    }
  }

  async seleccionarFoto() {
    try {
      const imagenBase64 = await this.cameraService.seleccionarFoto();
      this.imagenPreview = imagenBase64;
    } catch (error) {
      await this.mostrarError('Error al seleccionar la foto');
    }
  }

  quitarFoto() {
    this.imagenPreview = null;
  }

  async onSubmit() {
    if (this.avisoForm.valid) {
      try {
        const nuevoAviso: Aviso = {
          ...this.avisoForm.value,
          fecha: new Date(),
          imagen: this.imagenPreview || undefined
        };

        await this.avisoService.agregarAviso(nuevoAviso);
        
        await this.mostrarExito('Tu aviso se ha publicado!');
        this.navCtrl.navigateBack('/home');
      } catch (error) {
        await this.mostrarError('No se pudo crear el aviso');
      }
    } else {
      this.marcarControlesComoTocados();
    }
  }

  private marcarControlesComoTocados() {
    Object.keys(this.avisoForm.controls).forEach(key => {
      const control = this.avisoForm.get(key);
      control?.markAsTouched();
    });
  }

  private async mostrarExito(mensaje: string) {
    const alert = await this.alertController.create({
      header: 'Éxito',
      message: mensaje,
      buttons: ['OK']
    });
    
    await alert.present();
  }

  private async mostrarError(mensaje: string) {
    const alert = await this.alertController.create({
      header: 'Error',
      message: mensaje,
      buttons: ['OK']
    });
    
    await alert.present();
  }

  get titulo() {
    return this.avisoForm.get('titulo');
  }

  get descripcion() {
    return this.avisoForm.get('descripcion');
  }

  get categoria() {
    return this.avisoForm.get('categoria');
  }
}