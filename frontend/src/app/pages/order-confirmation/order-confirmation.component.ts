import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApiService } from '../../core/services/api.service';
import { Order } from '../../core/models';

@Component({
  selector: 'app-order-confirmation',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './order-confirmation.component.html',
  styleUrls: ['./order-confirmation.component.css']
})
export class OrderConfirmationComponent implements OnInit {
  order: Order | null = null;
  loading = true;

  constructor(
    private apiService: ApiService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const orderId = +params['id'];
      this.loadOrder(orderId);
    });
  }

  loadOrder(orderId: number): void {
    this.loading = true;
    this.apiService.getOrder(orderId).subscribe({
      next: (order) => {
        this.order = order;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading order:', error);
        this.loading = false;
      }
    });
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('hu-HU', {
      style: 'currency',
      currency: 'HUF',
      minimumFractionDigits: 0
    }).format(price);
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleString('hu-HU');
  }

  getStatusText(status: string): string {
    const statusMap: any = {
      'pending': 'Függőben',
      'processing': 'Feldolgozás alatt',
      'completed': 'Teljesítve',
      'cancelled': 'Törölve'
    };
    return statusMap[status] || status;
  }

  getPaymentMethod(method: string): string {
    const methodMap: any = {
      'card': 'Bankkártya',
      'cash': 'Készpénz (utánvét)',
      'transfer': 'Átutalás'
    };
    return methodMap[method] || method;
  }

  getPaymentStatus(status: string): string {
    const statusMap: any = {
      'pending': 'Függőben',
      'completed': 'Fizetve',
      'failed': 'Sikertelen'
    };
    return statusMap[status] || status;
  }
}
