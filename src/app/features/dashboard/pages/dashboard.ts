
import { Component, OnInit, inject } from '@angular/core';

import { PageHeader } from '../../../shared/components/page-header/page-header';

import { CustomersService } from '../../customers/services/customers.service';
import { AppointmentsService } from '../../appointments/services/appointments.service';

@Component({
    selector: 'app-dashboard',
    imports: [PageHeader],
    templateUrl: './dashboard.html',
    styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {

    private readonly customersService = inject(CustomersService);
    private readonly appointmentsService = inject(AppointmentsService);

    totaleClienti = 0;
    totaleAppuntamenti = 0;

    ngOnInit(): void {
        this.caricaStatistiche();
    }

    caricaStatistiche(): void {
        this.totaleClienti = this.customersService.getAll().length;
        this.totaleAppuntamenti = this.appointmentsService.getAll().length;
    }
}
