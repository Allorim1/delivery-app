import { Component } from '@angular/core';
import { Api } from '../services/api';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  orders: any[] = [];
  loading = false;
  error: string | null = null;
  selectedOrder: any = null;

  constructor(private api: Api) {}

  ionViewWillEnter() {
    this.loadOrders();
  }

  getStatusColor(status: string): string {
    const colors: { [key: string]: string } = {
      confirmar: 'primary',
      pendiente: 'secondary',
      procesando: 'warning',
      procesado: 'success',
      enviado: 'tertiary',
      entregado: 'success',
      cancelado: 'danger',
    };
    return colors[status] || 'medium';
  }

  getStatusLabel(status: string): string {
    const labels: { [key: string]: string } = {
      confirmar: 'Esperando confirmación',
      pendiente: 'Recibido',
      procesando: 'En proceso',
      procesado: 'Asignado',
      enviado: 'En camino',
      entregado: 'Entregado',
      cancelado: 'Cancelado',
    };
    return labels[status] || status;
  }

  loadOrders() {
    this.loading = true;
    this.api.getAssignedOrders().subscribe({
      next: (orders) => {
        this.orders = orders;
        this.loading = false;
      },
      error: (err) => {
        this.error = err.error?.error || 'Error al cargar pedidos';
        this.loading = false;
      }
    });
  }

  updateStatus(orderId: string, status: string) {
    this.api.updateOrderStatus(orderId, { status }).subscribe({
      next: () => {
        this.loadOrders();
      },
      error: (err) => {
        this.error = err.error?.error || 'Error al actualizar estado';
      }
    });
  }
}
