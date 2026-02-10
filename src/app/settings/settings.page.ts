import { Component } from '@angular/core';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-settings',
  templateUrl: 'settings.page.html',
  styleUrls: ['settings.page.scss'],
  standalone: false,
})
export class SettingsPage {

  constructor(private alertController: AlertController) {}

  changeProfilePicture() {
    console.log('Change profile picture');
    this.showNotImplementedAlert('Profile picture change');
  }

  logout() {
    this.showAlert('Logout', 'Are you sure you want to logout?', () => {
      console.log('User logged out');
      // Implement logout logic here
    });
  }

  private async showAlert(header: string, message: string, handler?: Function) {
    const alert = await this.alertController.create({
      header,
      message,
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Confirm',
          handler: () => {
            if (handler) handler();
          }
        }
      ]
    });
    await alert.present();
  }

  private async showNotImplementedAlert(feature: string) {
    const alert = await this.alertController.create({
      header: 'Feature Coming Soon',
      message: `${feature} will be implemented in a future update.`,
      buttons: ['OK']
    });
    await alert.present();
  }
}