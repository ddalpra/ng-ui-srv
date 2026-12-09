import { Injectable } from '@angular/core';
import { Appuntamento } from '../models/appointment.model';

@Injectable({
    providedIn: 'root'
})
export class AppointmentsService {

    private appuntamenti: Appuntamento[] = [];

    private prossimoId = 1;

    getAll(): Appuntamento[] {
        return [...this.appuntamenti];
    }

    create(
        dati: Omit<Appuntamento, 'id'>
    ): Appuntamento {

        const nuovoAppuntamento: Appuntamento = {
            id: this.prossimoId++,
            ...dati
        };

        this.appuntamenti = [
            ...this.appuntamenti,
            nuovoAppuntamento
        ];

        return nuovoAppuntamento;
    }

    delete(id: number): void {
        this.appuntamenti = this.appuntamenti.filter(
            appuntamento => appuntamento.id !== id
        );
    }
}
