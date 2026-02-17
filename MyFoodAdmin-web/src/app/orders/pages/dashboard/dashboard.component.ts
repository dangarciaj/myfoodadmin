import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  // Simulando pedidos que viriam do .NET/Service Bus
  orders = [
    {
      id: '101',
      platform: 'iFood',
      customer: 'João Silva',
      items: ['2x Hambúrguer', '1x Coca-Cola'],
      total: 45.90,
      status: 'PENDING',
      time: '12:30'
    },
    {
      id: '102',
      platform: 'Keeta',
      customer: 'Maria Souza',
      items: ['1x Pizza G'],
      total: 62.00,
      status: 'PREPARING',
      time: '12:15'
    },
    {
      id: '103',
      platform: '99Food',
      customer: 'Carlos Lima',
      items: ['1x Açaí 500ml'],
      total: 18.50,
      status: 'READY',
      time: '12:00'
    },
    {
      id: '104',
      platform: 'iFood',
      customer: 'Ana Paula',
      items: ['1x Combo Sushi'],
      total: 89.90,
      status: 'PENDING',
      time: '12:35'
    }
  ];

  // Helper para filtrar no HTML
  getOrdersByStatus(status: string) {
    return this.orders.filter(o => o.status === status);
  }
}