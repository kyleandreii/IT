import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { CreateNoteModalComponent } from './create-note-modal.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule
  ],
  declarations: [CreateNoteModalComponent],
  exports: [CreateNoteModalComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class CreateNoteModalModule {}
