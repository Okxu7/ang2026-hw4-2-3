import { Component } from '@angular/core';
import { TimeAgoPipe } from '../time-ago-pipe'; // перевірте точну назву файлу! завдання 3
@Component({
  selector: 'app-activity-log',
  // imports: [], // завдання 2
  imports: [TimeAgoPipe], // обов'язково реєструємо пайп тут для завдання3
  templateUrl: './activity-log.html',
  styleUrl: './activity-log.css',
})
export class ActivityLog {
  readonly activities = [
    { title: 'User logged in', date: new Date(Date.now() - 5 * 60 * 1000) },    // 5 хвилин тому
    { title: 'File uploaded', date: new Date(Date.now() - 2 * 60 * 60 * 1000) }, // 2 години тому
    { title: 'Profile updated', date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000) }, // 3 дні тому
    { title: 'User registered', date: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000) }, // 45 днів тому
    { title: 'Account created', date: new Date(Date.now() - 400 * 24 * 60 * 60 * 1000) } // 400 днів тому
  ];
}
