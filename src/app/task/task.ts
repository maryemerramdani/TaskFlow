import { Component, signal, computed } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { ColorPipe } from '../pipe/color-pipe';

export interface TaskItem {
  id: number;
  title: string;
  date: Date;
}

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [DatePipe, UpperCasePipe, ColorPipe],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  private nextId = 1;

  tasks = signal<TaskItem[]>([]);
  count = computed(() => this.tasks().length);

  addTask(input: HTMLInputElement) {
    const title = input.value.trim();
    if (!title) return;

    const newTask: TaskItem = { id: this.nextId++, title, date: new Date() };
    this.tasks.update((items) => [...items, newTask]);
    input.value = '';
  }

  deleteTask(id: number) {
    this.tasks.update((items) => items.filter((task) => task.id !== id));
  }

  deleteAllTask() {
    this.tasks.set([]);
  }
}