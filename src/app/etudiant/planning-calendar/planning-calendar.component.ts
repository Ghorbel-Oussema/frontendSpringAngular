import { Component, Input, OnChanges, OnDestroy, SimpleChanges } from '@angular/core';
import { Router } from '@angular/router';
import { SeanceDto } from 'src/app/core/services/etudiant-api.service';

import { Calendar, CalendarOptions, EventInput } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { EventClickArg } from '@fullcalendar/core';
@Component({
  selector: 'app-planning-calendar',
  templateUrl: './planning-calendar.component.html',
  styleUrls: ['./planning-calendar.component.css']
})
export class PlanningCalendarComponent implements OnChanges, OnDestroy {

  @Input() seances: SeanceDto[] = [];

  private calendar?: Calendar;

  // palette simple (tu peux changer)
  private palette = [
    '#2563eb', '#16a34a', '#dc2626', '#7c3aed', '#ea580c',
    '#0891b2', '#9333ea', '#65a30d', '#0f766e', '#b45309'
  ];

  constructor(private router: Router) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['seances']) {
      if (!this.calendar) {
        this.initCalendar();
      } else {
        this.refreshEvents();
      }
    }
  }

  ngOnDestroy(): void {
    this.calendar?.destroy();
    this.calendar = undefined;
  }

  private initCalendar(): void {
    const el = document.getElementById('calendar');
    if (!el) return;

    const options: CalendarOptions = {
      plugins: [dayGridPlugin, timeGridPlugin, interactionPlugin],
      initialView: 'timeGridWeek',
      headerToolbar: {
        left: 'prev,next today',
        center: 'title',
        right: 'dayGridMonth,timeGridWeek,timeGridDay'
      },
      height: 'auto',

      eventClick: (info: EventClickArg) => {
        const coursCode = info.event.extendedProps['coursCode'];
        if (coursCode) {
          this.router.navigate(['/etudiant/cours', coursCode]);
        }
      },

      events: this.toEvents(this.seances)
    };

    this.calendar = new Calendar(el, options);
    this.calendar.render();
  }

  private refreshEvents(): void {
    if (!this.calendar) return;

    this.calendar.removeAllEvents();
    this.toEvents(this.seances).forEach(e => this.calendar!.addEvent(e));
  }

  private toEvents(seances: SeanceDto[]): EventInput[] {
    const colorByCours = this.buildColorMap(seances);

    return seances.map(s => {
      const start = `${s.date}T${this.normalizeTime(s.heureDebut)}`;
      const end = `${s.date}T${this.normalizeTime(s.heureFin)}`;
      const title = `${s.coursTitre || ''} (${s.coursCode || ''})`;

      const coursCode = s.coursCode || 'NA';
      const color = colorByCours.get(coursCode);

      return {
        title,
        start,
        end,
        backgroundColor: color,
        borderColor: color,
        textColor: '#ffffff',
        extendedProps: {
          coursCode: s.coursCode,
          salleNom: s.salleNom,
          formateurNom: s.formateurNom,
          groupeNom: s.groupeNom
        }
      };
    });
  }

  private buildColorMap(seances: SeanceDto[]): Map<string, string> {
    const codes = Array.from(new Set(seances.map(s => s.coursCode).filter(Boolean) as string[]));
    const map = new Map<string, string>();
    codes.forEach((code, i) => map.set(code, this.palette[i % this.palette.length]));
    return map;
  }

  private normalizeTime(t: string): string {
    if (!t) return '00:00:00';
    if (t.length === 5) return t + ':00';
    return t;
  }
}
