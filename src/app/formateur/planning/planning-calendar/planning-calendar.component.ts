import { Component, Input, OnChanges, OnDestroy, SimpleChanges } from '@angular/core';
import { Router } from '@angular/router';
import { Calendar, CalendarOptions, EventInput } from '@fullcalendar/core';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin, { DateClickArg } from '@fullcalendar/interaction';
import { EventClickArg } from '@fullcalendar/core';
import { SeanceDto } from 'src/app/core/services/formateur-api.service';@Component({
  selector: 'app-planning-calendar',
  templateUrl: './planning-calendar.component.html',
  styleUrls: ['./planning-calendar.component.css']
})
export class PlanningCalendarComponent implements OnChanges, OnDestroy {

  @Input() seances: SeanceDto[] = [];
  @Input() gotoDate?: string; // optionnel: "YYYY-MM-DD"

  private calendar?: Calendar;

  constructor(private router: Router) {}

  ngOnChanges(changes: SimpleChanges): void {
    // init au 1er passage
    if (!this.calendar) {
      this.initCalendar();
    }

    // mise à jour events quand seances change
    if (changes['seances'] && this.calendar) {
      this.refreshEvents();
    }

    // naviguer si gotoDate change
    if (changes['gotoDate'] && this.calendar && this.gotoDate) {
      this.calendar.gotoDate(this.gotoDate);
    }
  }

  ngOnDestroy(): void {
    if (this.calendar) {
      this.calendar.destroy();
      this.calendar = undefined;
    }
  }

  private initCalendar(): void {
    const el = document.getElementById('formateurCalendar');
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
          this.router.navigate(['/formateur/cours', coursCode]);
        }
      },

      dateClick: (_arg: DateClickArg) => {
        // optionnel
      },

      events: []
    };

    this.calendar = new Calendar(el, options);
    this.calendar.render();
    this.refreshEvents();
  }

  private refreshEvents(): void {
    if (!this.calendar) return;

    this.calendar.removeAllEvents();

    const events = this.seances.map(s => this.seanceToEvent(s));
    events.forEach(e => this.calendar!.addEvent(e));
  }

  private seanceToEvent(s: SeanceDto): EventInput {
    const start = `${s.date}T${this.normalizeTime(s.heureDebut)}`;
    const end = `${s.date}T${this.normalizeTime(s.heureFin)}`;

    const code = s.coursCode || '';
    const title = `${s.coursTitre || ''} (${code})`;

    // ✅ couleur stable par cours
    const color = this.colorForCode(code);

    return {
      title,
      start,
      end,
      backgroundColor: color,
      borderColor: color,
      extendedProps: {
        coursCode: s.coursCode,
        salleNom: s.salleNom,
        groupeNom: s.groupeNom
      }
    };
  }

  private normalizeTime(t: string): string {
    if (!t) return '00:00:00';
    if (t.length === 5) return t + ':00'; // "08:00" => "08:00:00"
    return t;
  }

  private colorForCode(code: string): string {
    // hash -> hue
    let hash = 0;
    for (let i = 0; i < code.length; i++) {
      hash = (hash * 31 + code.charCodeAt(i)) >>> 0;
    }
    const hue = hash % 360;
    // HSL => couleur lisible
    return `hsl(${hue}, 70%, 45%)`;
  }
}
