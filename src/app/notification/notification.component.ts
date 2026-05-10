import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-notification',
  template: `<div
    class="alert alert-success text-center"
    [hidden]="displayNotification"
  >
    This website uses cookies to improve your experience.
    <div class="close">
      <button class="btn" (click)="closeNotification()">X</button>
    </div>
  </div>`,
  styles: [
    '.notification-div {margin: 10px 0px; padding: 10px 20px;background-color: #FAD7A0; text-align: center; } ',
  ],
})
export class NotificationComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}

  displayNotification: boolean = false;
  closeNotification() {
    this.displayNotification = true;
  }
}
