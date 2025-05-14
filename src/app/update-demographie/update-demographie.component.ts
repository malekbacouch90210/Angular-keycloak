import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Demographie } from '../model/demographie.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-update-demographie',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './update-demographie.component.html',
  styles: ['']
})
export class UpdateDemographieComponent {
  @Input() demographie!: Demographie;
  @Input() ajout!: boolean;
  @Output() demographieUpdated = new EventEmitter<Demographie>();

  saveDemographie(): void {
    if (this.demographie && this.demographie.nomDem) { // Safety check
      this.demographieUpdated.emit(this.demographie);
    } else {
      console.error('Cannot emit: demographie is invalid', this.demographie);
    }
  }
}
