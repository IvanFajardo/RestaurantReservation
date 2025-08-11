import { Component, DestroyRef, OnInit } from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatStepperModule } from '@angular/material/stepper';
import {
  MatTimepickerModule,
  MatTimepickerOption,
} from '@angular/material/timepicker';
import { AppService } from '../services/app';
import { IApp } from '../types/app.model';
import { MatSelectModule } from '@angular/material/select';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { IReservation } from '../types/reservation.model';
import { Router } from '@angular/router';
import { IRegion } from '../types/region.model';

@Component({
  selector: 'app-reservation',
  imports: [
    MatButtonModule,
    MatStepperModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatCheckboxModule,
    MatTimepickerModule,
    MatSelectModule,
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './reservation.html',
  styleUrl: './reservation.scss',
})
export class ReservationComponent implements OnInit {
  constructor(
    private readonly app: AppService,
    private readonly destroy: DestroyRef,
    private readonly router: Router,
  ) {}

  reservationFormGroup!: FormGroup;
  detailsFormGroup!: FormGroup;

  get details(): IApp {
    return this.app.details;
  }

  get region(): IRegion | undefined {
    return this.app.details.regions.filter(
      (data) => data.name === this.reservationFormGroup.value.preferedRegion,
    )[0];
  }

  get minMaxDate(): { min: Date; max: Date } {
    return {
      min: new Date(this.details.minDate),
      max: new Date(this.details.maxDate),
    };
  }

  getDetailsControl(control: string): FormControl {
    return this.detailsFormGroup.get(control) as FormControl;
  }

  getReservationControl(control: string): FormControl {
    return this.reservationFormGroup.get(control) as FormControl;
  }

  filteredData(date: Date): Array<number> {
    return this.app.list
      .filter(
        (data) =>
          new Date(data.reservationDateTime).toDateString() ===
            new Date(date).toDateString() &&
          data.region === this.reservationFormGroup.value.preferedRegion,
      )
      .map((data) => new Date(data.reservationDateTime).getTime());
  }

  timeOptions(date?: Date): MatTimepickerOption<Date>[] {
    let newDate = this.reservationFormGroup.value.reservationDate;
    if (date) {
      newDate = date;
    }
    if (!this.reservationFormGroup.value.reservationDate && !date) {
      return [
        {
          label: 'Today',
          value: new Date(),
        },
      ];
    }
    const timeArr = [];
    const minTime = new Date(newDate);
    const maxTime = new Date(newDate);
    const reservedDates = this.filteredData(newDate);

    minTime.setHours(Number(this.app.details.minTime));
    maxTime.setHours(Number(this.app.details.maxTime));
    for (let index = minTime.getTime(); index <= maxTime.getTime(); ) {
      const newDate = new Date(index);
      if (!reservedDates.includes(newDate.getTime())) {
        timeArr.push({
          label: new Date(index).toLocaleString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          }),
          value: new Date(index),
        });
      }

      newDate.setMinutes(newDate.getMinutes() + 30);
      index = newDate.getTime();
    }
    return timeArr;
  }

  dateFilter = (d: Date | null) => {
    const date = d || new Date();
    const minDate = new Date(this.app.details.minDate);
    const maxDate = new Date(this.app.details.maxDate);

    if (date >= minDate && date <= maxDate) {
      return this.timeOptions(date)?.length > 0;
    }

    return false;
  };

  submit() {
    if (this.detailsFormGroup.invalid || this.reservationFormGroup.invalid) {
      return;
    }
    const reservationDateTime = new Date(
      this.reservationFormGroup.value.reservationDate,
    );
    reservationDateTime.setHours(
      (this.reservationFormGroup.value.reservationTime as Date).getHours(),
    );
    reservationDateTime.setMinutes(
      (this.reservationFormGroup.value.reservationTime as Date).getMinutes(),
    );
    const form: IReservation = {
      reservationDateTime: reservationDateTime.toISOString(),
      region: this.reservationFormGroup.value.preferedRegion,
      partySize: this.reservationFormGroup.value.partySize,
      hasChildren: this.reservationFormGroup.value.hasChildren,
      hasSmoker: this.reservationFormGroup.value.hasSmoker,
      name: this.detailsFormGroup.value.name,
      email: this.detailsFormGroup.value.email,
      phoneNumber: this.detailsFormGroup.value.phone,
      dateReserved: new Date().toISOString(),
    };

    this.app.addToList(form);
    this.router.navigateByUrl('');
  }

  ngOnInit(): void {
    this.reservationFormGroup = new FormGroup({
      preferedRegion: new FormControl('', Validators.required),
      reservationDate: new FormControl(
        { value: '', disabled: true },
        Validators.required,
      ),
      reservationTime: new FormControl(
        { value: '', disabled: true },
        Validators.required,
      ),
      partySize: new FormControl(
        { value: '', disabled: true },
        Validators.required,
      ),
      hasChildren: new FormControl(
        { value: false, disabled: true },
        Validators.required,
      ),
      hasSmoker: new FormControl(
        { value: false, disabled: true },
        Validators.required,
      ),
    });

    this.detailsFormGroup = new FormGroup({
      name: new FormControl('', Validators.required),
      email: new FormControl('', Validators.required),
      phone: new FormControl('', Validators.required),
    });

    this.reservationFormGroup
      .get('preferedRegion')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroy))
      .subscribe(() => {
        if (this.reservationFormGroup.get('preferedRegion')?.valid) {
          this.reservationFormGroup.get('reservationDate')?.enable();
          this.reservationFormGroup.get('hasChildren')?.enable();
          this.reservationFormGroup.get('hasSmoker')?.enable();
        } else {
          this.reservationFormGroup.get('reservationDate')?.disable();
          this.reservationFormGroup.get('hasChildren')?.disable();
          this.reservationFormGroup.get('hasSmoker')?.disable();
        }

        this.reservationFormGroup.get('reservationDate')?.reset();
        this.reservationFormGroup.get('hasChildren')?.setValue(false);
        this.reservationFormGroup.get('hasSmoker')?.setValue(false);
      });

    this.reservationFormGroup
      .get('reservationDate')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroy))
      .subscribe(() => {
        if (this.reservationFormGroup.get('reservationDate')?.valid) {
          this.reservationFormGroup.get('reservationTime')?.enable();
        } else {
          this.reservationFormGroup.get('reservationTime')?.disable();
        }
        this.reservationFormGroup.get('reservationTime')?.reset();
      });

    this.reservationFormGroup
      .get('reservationTime')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroy))
      .subscribe(() => {
        if (this.reservationFormGroup.get('reservationTime')?.valid) {
          this.reservationFormGroup.get('partySize')?.enable();
        } else {
          this.reservationFormGroup.get('partySize')?.disable();
        }
        this.reservationFormGroup.get('partySize')?.reset();
      });

    this.reservationFormGroup
      .get('hasChildren')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroy))
      .subscribe((data) => {
        if (!this.region?.isChildrenAllowed && !!data) {
          this.reservationFormGroup
            .get('hasChildren')
            ?.setErrors({ invalid: true });
        } else {
          this.reservationFormGroup.get('hasChildren')?.setErrors(null);
        }
      });

    this.reservationFormGroup
      .get('hasSmoker')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroy))
      .subscribe((data) => {
        if (!this.region?.isSmokingAllowed && !!data) {
          this.reservationFormGroup
            .get('hasSmoker')
            ?.setErrors({ invalid: true });
        } else {
          this.reservationFormGroup.get('hasSmoker')?.setErrors(null);
        }
      });
  }
}
