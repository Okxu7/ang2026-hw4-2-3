// import { Pipe, PipeTransform } from '@angular/core';

// @Pipe({
//   name: 'timeAgo'
// })
// export class TimeAgoPipe implements PipeTransform {

//   transform(value: unknown, ...args: unknown[]): unknown {
//     return null;
//   }

// }


import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'timeAgo',
})
export class TimeAgoPipe implements PipeTransform {
  transform(value: Date | string | null | undefined): string {
    if (!value) {
      return '';
    }

    // Приводимо вхідне значення до об'єкта Date
    const date = value instanceof Date ? value : new Date(value);

    // Перевіряємо, чи дата коректна
    if (isNaN(date.getTime())) {
      return '';
    }

    // Різниця в секундах між поточним моментом і переданою датою
    const diffSeconds = Math.floor((Date.now() - date.getTime()) / 1000);

    // Менше хвилини
    if (diffSeconds < 60) {
      return 'just now';
    }

    // Хвилини (менше години)
    const minutes = Math.floor(diffSeconds / 60);
    if (minutes < 60) {
      return `${minutes} min ago`;
    }

    // Години (менше доби)
    const hours = Math.floor(minutes / 60);
    if (hours < 24) {
      return `${hours} h ago`;
    }

    // Дні (менше тижня)
    const days = Math.floor(hours / 24);
    if (days < 7) {
      return `${days} d ago`;
    }

    // Тижні (менше місяця)
    if (days < 30) {
      const weeks = Math.floor(days / 7);
      return `${weeks} w ago`;
    }

    // Місяці (менше року)
    if (days < 365) {
      const months = Math.max(1, Math.floor(days / 30.44));
      return `${months} mo ago`;
    }

    // Роки (рік і більше)
    const years = Math.floor(days / 365);
    return `${years} y ago`;
  }
}
