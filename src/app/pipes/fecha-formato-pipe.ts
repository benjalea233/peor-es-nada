import { Pipe, PipeTransform } from '@angular/core';
import { DatePipe } from '@angular/common';

@Pipe({
  name: 'fechaFormato',
  standalone: true
})
export class FechaFormatoPipe implements PipeTransform {
  transform(value: Date | string | undefined): string {
    if (!value) return '';
    
    const date = typeof value === 'string' ? new Date(value) : value;
    const datePipe = new DatePipe('es-ES');
    
    return datePipe.transform(date, 'dd/MM/yyyy HH:mm') || '';
  }
}
