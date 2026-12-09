import { Component, OnInit, inject } from '@angular/core';
import {
    FormBuilder,
    ReactiveFormsModule,
    Validators
} from '@angular/forms';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

import { DataTable } from '../../../shared/components/data-table/data-table';
import { FormDialog } from '../../../shared/components/form-dialog/form-dialog';
import { PageHeader } from '../../../shared/components/page-header/page-header';

import { TableColumn } from '../../../shared/models/table-column';

import { Appuntamento } from '../models/appointment.model';
import { AppointmentsService } from '../services/appointments.service';

@Component({
    selector: 'app-appointments',
    imports: [
        PageHeader,
        ButtonModule,
        InputTextModule,
        ReactiveFormsModule,
        DataTable,
        FormDialog
    ],
    templateUrl: './appointments.html',
    styleUrl: './appointments.scss'
})
export class Appointments implements OnInit {

    private readonly appointmentsService = inject(AppointmentsService);

    private readonly fb = new FormBuilder();

    dialogVisibile = false;

    appuntamentoSelezionato: Appuntamento | null = null;

    appuntamenti: Appuntamento[] = [];

    colonne: TableColumn[] = [
        { field: 'cliente', header: 'Cliente' },
        { field: 'data', header: 'Data' },
        { field: 'ora', header: 'Ora' },
        { field: 'descrizione', header: 'Descrizione', sortable: false }
    ];

    appuntamentoForm = this.fb.group({
        cliente: ['', Validators.required],
        data: ['', Validators.required],
        ora: ['', Validators.required],
        descrizione: ['']
    });

    ngOnInit(): void {
        this.caricaAppuntamenti();
    }

    caricaAppuntamenti(): void {
        this.appuntamenti = this.appointmentsService.getAll();
    }

    nuovoAppuntamento(): void {
        this.appuntamentoSelezionato = null;
        this.appuntamentoForm.reset();
        this.dialogVisibile = true;
    }

    modificaAppuntamento(appuntamento: Appuntamento): void {
        this.appuntamentoSelezionato = appuntamento;

        this.appuntamentoForm.patchValue({
            cliente: appuntamento.cliente,
            data: appuntamento.data,
            ora: appuntamento.ora,
            descrizione: appuntamento.descrizione
        });

        this.dialogVisibile = true;
    }

    salvaAppuntamento(): void {
        if (this.appuntamentoForm.invalid) {
            this.appuntamentoForm.markAllAsTouched();
            return;
        }

        const dati = this.appuntamentoForm.getRawValue();

        const datiAppuntamento = {
            cliente: dati.cliente!,
            data: dati.data!,
            ora: dati.ora!,
            descrizione: dati.descrizione ?? ''
        };

        if (this.appuntamentoSelezionato) {
            this.appointmentsService.update(
                this.appuntamentoSelezionato.id,
                datiAppuntamento
            );
        } else {
            this.appointmentsService.create(datiAppuntamento);
        }

        this.caricaAppuntamenti();
        this.chiudiDialog();
    }

    eliminaAppuntamento(id: number): void {
        this.appointmentsService.delete(id);
        this.caricaAppuntamenti();
    }

    annulla(): void {
        this.chiudiDialog();
    }

    private chiudiDialog(): void {
        this.dialogVisibile = false;
        this.appuntamentoSelezionato = null;
        this.appuntamentoForm.reset();
    }
}