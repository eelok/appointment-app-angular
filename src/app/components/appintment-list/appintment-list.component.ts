import { Component, OnInit } from '@angular/core';
import { Appointment } from 'src/app/models/appointment';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-appintment-list',
  templateUrl: './appintment-list.component.html',
  styleUrls: ['./appintment-list.component.css'],
})
export class AppintmentListComponent implements OnInit {
  // appointments: Appointment[] = [
  //   {
  //     id: '1',
  //     title: 'RAV appointment',
  //     date: new Date('2025-08-14'),
  //   },
  //   {
  //     id: '2',
  //     title: 'lunch with Tim at Migrtos',
  //     date: new Date('2025-08-15'),
  //   },
  //   {
  //     id: '3',
  //     title: 'Walf from Spiez till Fauelsee',
  //     date: new Date('2025-08-15'),
  //   },
  // ];
  appointmentList: Appointment[] = [];
  newTitle: string = '';
  newDate: Date = new Date();
  hasSelectedDate: boolean = false;
  appointments: Appointment[] = [];

  ngOnInit(): void {
    let localSotrageAppointmet = localStorage.getItem('appointments');
    this.appointments = localSotrageAppointmet
      ? JSON.parse(localSotrageAppointmet)
      : [];
  }

  onDateChange(): void {
    this.hasSelectedDate = true;
  }

  addAppointment(): void {
    if (!this.newTitle.trim() || !this.hasSelectedDate) {
      throw new Error('title and date are mandatory');
    }
    const appointment: Appointment = {
      id: uuidv4(),
      title: this.newTitle,
      date: this.newDate,
    };

    this.appointments.push(appointment);
    this.newTitle = '';
    this.newDate = new Date();
    this.hasSelectedDate = false;
    localStorage.setItem('appointments', JSON.stringify(this.appointments));
  }

  removeAppointmet(index: number): void {
    this.appointments.splice(index, 1);
    localStorage.setItem('appointments', JSON.stringify(this.appointments));
  }

  getAllAppointments(): Appointment[] {
    return this.appointments;
  }
}
