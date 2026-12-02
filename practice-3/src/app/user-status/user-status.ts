// import { Component, signal } from '@angular/core';

// @Component({
//   selector: 'app-user-status',
//   imports: [],
//   templateUrl: './user-status.html',
//   styleUrl: './user-status.css',
// })
// export class UserStatus {
//   readonly isOnline = signal<boolean>(navigator.onLine);
//   readonly message = signal<string>('');
// }

import { Component, OnDestroy, OnInit, effect, signal } from '@angular/core';

@Component({
  selector: 'app-user-status',
  imports: [],
  templateUrl: './user-status.html',
  styleUrl: './user-status.css',
})
export class UserStatus implements OnInit, OnDestroy {
  // Початковий стан беремо з браузера (navigator.onLine)
  isOnline = signal<boolean>(navigator.onLine);

  // Допоміжні сигнали для кольору тексту та повідомлення під статусом
  textColor = signal<string>('green');
  statusMessage = signal<string>('');

  // Стрілкові функції зберігають контекст this для addEventListener / removeEventListener
  private setOnline = (): void => {
    this.isOnline.set(true);
  };

  private setOffline = (): void => {
    this.isOnline.set(false);
  };

  constructor() {
    // Effect автоматично спрацьовує при старті та щоразу при зміні isOnline
    effect(() => {
      const online = this.isOnline();

      // 1. Вивід у консоль
      console.log(online ? 'User is online' : 'User is offline');

      // 2. Зміна кольору тексту (і на сторінці, і в самому компоненті)
      const color = online ? 'green' : 'gray';
      this.textColor.set(color);
      document.body.style.color = color;

      // 3. Коротке повідомлення під статусом
      this.statusMessage.set(
        online ? 'Підключення відновлено' : 'Немає мережі'
      );
    });
  }

  ngOnInit(): void {
    window.addEventListener('online', this.setOnline);
    window.addEventListener('offline', this.setOffline);
  }

  // Обов'язкова відписка від подій при знищенні компонента
  ngOnDestroy(): void {
    window.removeEventListener('online', this.setOnline);
    window.removeEventListener('offline', this.setOffline);
  }
}
