import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ActivityLog } from "./activity-log/activity-log";
import { UserStatus } from "./user-status/user-status";

@Component({
  selector: 'app-root',
  imports: [ActivityLog, UserStatus],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('practice-3');
}
