import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

import { DataTable } from '../../../shared/components/data-table/data-table';
import { FormDialog } from '../../../shared/components/form-dialog/form-dialog';
import { PageHeader } from '../../../shared/components/page-header/page-header';
import { TableColumn } from '../../../shared/models/table-column';

import { Cliente } from '../models/customer.model';
import { CustomersService } from '../services/customers.service';

@Component({
    selector: 'app-customers',
    imports: [
        PageHeader,
        ButtonModule,
        InputTextModule,
        ReactiveFormsModule,
        DataTable,
        FormDialog
    ],
    templateUrl: './customers.html',
    styleUrl: './customers.scss'
})
export class Customers implements OnInit {

    private readonly customersService = inject(CustomersService);
    private readonly fb = new FormBuilder();

    dialogVisibile = false;

    clienteSelezionato: Cliente | null = null;

    clienti: Cliente[] = [];

    colonne: TableColumn[] = [
        { field: 'nome', header: 'Nome' },
        { field: 'cognome', header: 'Cognome' },
        { field: 'email', header: 'Email' },
        { field: 'telefono', header: 'Telefono' },
        { field: 'note', header: 'Note', sortable: false }
    ];

    clienteForm = this.fb.group({
        nome: ['', Validators.required],
        cognome: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        telefono: [''],
        note: ['']
    });

    ngOnInit(): void {
        this.caricaClienti();
    }

    caricaClienti(): void {
        this.clienti = this.customersService.getAll();
    }

    nuovoCliente(): void {
        this.clienteSelezionato = null;
        this.clienteForm.reset();
        this.dialogVisibile = true;
    }

    modificaCliente(cliente: Cliente): void {
        this.clienteSelezionato = cliente;

        this.clienteForm.patchValue({
            nome: cliente.nome,
            cognome: cliente.cognome,
            email: cliente.email,
            telefono: cliente.telefono,
            note: cliente.note
        });

        this.dialogVisibile = true;
    }

    salvaCliente(): void {
        if (this.clienteForm.invalid) {
            this.clienteForm.markAllAsTouched();
            return;
        }

        const dati = this.clienteForm.getRawValue();

        const datiCliente = {
            nome: dati.nome!,
            cognome: dati.cognome!,
            email: dati.email!,
            telefono: dati.telefono ?? '',
            note: dati.note ?? ''
        };

        if (this.clienteSelezionato) {
            this.customersService.update(
                this.clienteSelezionato.id,
                datiCliente
            );
        } else {
            this.customersService.create(datiCliente);
        }

        this.caricaClienti();
        this.chiudiDialog();
    }

    eliminaCliente(id: number): void {
        this.customersService.delete(id);
        this.caricaClienti();
    }

    annulla(): void {
        this.chiudiDialog();
    }

    private chiudiDialog(): void {
        this.dialogVisibile = false;
        this.clienteSelezionato = null;
        this.clienteForm.reset();
    }
}
