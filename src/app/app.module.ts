import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { IonicModule, IonicRouteStrategy } from '@ionic/angular';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { GroupsService } from './services/groups.service';
import { QuizPageModule } from './quiz/quiz.module';
import { CreateGroupModalComponent } from './modals/create-group-modal/create-group-modal.component';

@NgModule({
  declarations: [AppComponent, CreateGroupModalComponent],
  imports: [BrowserModule, IonicModule.forRoot(), AppRoutingModule, QuizPageModule, FormsModule],
  providers: [{ provide: RouteReuseStrategy, useClass: IonicRouteStrategy }, GroupsService],
  bootstrap: [AppComponent],
})
export class AppModule {}
