import { Component, Input, OnChanges, OnDestroy, SimpleChanges } from '@angular/core';

import { Calendar, CalendarOptions, EventInput, EventClickArg } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';

import { SeanceDetails } from 'src/app/core/services/admin.service';

@Component({
  selector: 'app-admin-planning-calendar',
  templateUrl: './admin-planning-calendar.component.html',
  styleUrls: ['./admin-planning-calendar.component.css']
})
export class AdminPlanningCalendarComponent implements OnChanges, OnDestroy {

  @Input() seances: SeanceDetails[] = [];

  // ✅ emit "details requested" via callback simple
  @Input() onDetails?: (s: SeanceDetails) => void;

  private calendar?: Calendar;

  private palette = [
    '#2563eb', '#16a34a', '#dc2626', '#7c3aed', '#ea580c',
    '#0891b2', '#9333ea', '#65a30d', '#0f766e', '#b45309'
  ];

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
    const el = document.getElementById('admin-calendar');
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
        const seanceId = info.event.extendedProps['seanceId'] as number | undefined;
        if (!seanceId) return;

        const found = this.seances.find(x => x.id === seanceId);
        if (found && this.onDetails) {
          this.onDetails(found); // ✅ ouvre le popup depuis le parent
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

  private toEvents(seances: SeanceDetails[]): EventInput[] {
    const colorByCours = this.buildColorMap(seances);

    return seances.map(s => {
      const start = `${s.date}T${this.normalizeTime(s.heureDebut)}`;
      const end = `${s.date}T${this.normalizeTime(s.heureFin)}`;

      const code = s.cours?.code || 'NA';
      const titre = s.cours?.titre || '';
      const title = titre ? `${titre} (${code})` : code;

      const color = colorByCours.get(code) || '#2563eb';

      return {
        title,
        start,
        end,
        backgroundColor: color,
        borderColor: color,
        textColor: '#ffffff',

        extendedProps: {
          seanceId: s.id,
          coursCode: s.cours?.code,
          coursTitre: s.cours?.titre,
          salleNom: s.salle?.nom,
          salleCapacite: s.salle?.capacite,
          groupeNom: s.groupe?.nom
        }
      };
    });
  }

  private buildColorMap(seances: SeanceDetails[]): Map<string, string> {
    const codes = Array.from(new Set(seances.map(s => s.cours?.code).filter(Boolean) as string[]));
    const map = new Map<string, string>();
    codes.forEach((code, i) => map.set(code, this.palette[i % this.palette.length]));
    return map;
  }

  private normalizeTime(t?: string): string {
    if (!t) return '00:00:00';
    if (t.length === 5) return t + ':00';
    if (t.length === 8) return t;
    return t; // fallback
  }
}
