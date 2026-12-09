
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

    update(
        id: number,
        dati: Omit<Appuntamento, 'id'>
    ): Appuntamento | undefined {

        const indice = this.appuntamenti.findIndex(
            appuntamento => appuntamento.id === id
        );

        if (indice === -1) {
            return undefined;
        }

        const appuntamentoAggiornato: Appuntamento = {
            id,
            ...dati
        };

        this.appuntamenti = this.appuntamenti.map(
            appuntamento =>
                appuntamento.id === id
                    ? appuntamentoAggiornato
                    : appuntamento
        );

        return appuntamentoAggiornato;
    }

    delete(id: number): void {
        this.appuntamenti = this.appuntamenti.filter(
            appuntamento => appuntamento.id !== id
        );
    }
}
