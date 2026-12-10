import { Injectable } from '@angular/core';
import { Cliente } from '../models/customer.model';

@Injectable({
    providedIn: 'root'
})
export class CustomersService {

    private clienti: Cliente[] = [];
    private prossimoId = 1;

    getAll(): Cliente[] {
        return [...this.clienti];
    }

    create(dati: Omit<Cliente, 'id'>): Cliente {
        const nuovoCliente: Cliente = {
            id: this.prossimoId++,
            ...dati
        };

        this.clienti = [
            ...this.clienti,
            nuovoCliente
        ];

        return nuovoCliente;
    }

    update(id: number, dati: Omit<Cliente, 'id'>): Cliente | undefined {
        const indice = this.clienti.findIndex(
            cliente => cliente.id === id
        );

        if (indice === -1) {
            return undefined;
        }

        const clienteAggiornato: Cliente = {
            id,
            ...dati
        };

        this.clienti = this.clienti.map(cliente =>
            cliente.id === id ? clienteAggiornato : cliente
        );

        return clienteAggiornato;
    }

    delete(id: number): void {
        this.clienti = this.clienti.filter(
            cliente => cliente.id !== id
        );
    }
}