import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { Order, OrderItem } from '../../../core/models';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.css'
})
export class OrdersComponent implements OnInit {
  private apiService = inject(ApiService);

  orders: Order[] = [];
  filteredOrders: Order[] = [];
  isLoading: boolean = true;
  error: string = '';
  
  // Filters
  searchTerm: string = '';
  statusFilter: string = '';
  
  // Detail Modal
  showDetailModal: boolean = false;
  selectedOrder: Order | null = null;

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    this.isLoading = true;
    this.error = '';

    this.apiService.getOrders().subscribe({
      next: (data) => {
        this.orders = data;
        this.filteredOrders = data;
        this.isLoading = false;
        this.applyFilters();
      },
      error: (error) => {
        console.error('Rendelések betöltése sikertelen:', error);
        this.error = 'Nem sikerült betölteni a rendeléseket!';
        this.isLoading = false;
      }
    });
  }

  applyFilters() {
    this.filteredOrders = this.orders.filter(order => {
      const matchesSearch = !this.searchTerm || 
        order.customer?.name?.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        order.customer?.email?.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        order.id.toString().includes(this.searchTerm);
      
      const matchesStatus = !this.statusFilter || order.status === this.statusFilter;

      return matchesSearch && matchesStatus;
    });
  }

  onSearchChange() {
    this.applyFilters();
  }

  onStatusFilterChange() {
    this.applyFilters();
  }

  viewOrderDetails(order: Order) {
    this.selectedOrder = order;
    this.showDetailModal = true;
  }

  closeDetailModal() {
    this.showDetailModal = false;
    this.selectedOrder = null;
  }

  formatCurrency(value: number | string): string {
    const numValue = typeof value === 'string' ? parseFloat(value) : value;
    return new Intl.NumberFormat('hu-HU', {
      style: 'currency',
      currency: 'HUF',
      minimumFractionDigits: 0
    }).format(numValue);
  }

  formatDate(dateString: string | undefined): string {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('hu-HU', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  }

  getStatusText(status: string): string {
    const statusMap: { [key: string]: string } = {
      'pending': 'Függőben',
      'processing': 'Feldolgozás alatt',
      'completed': 'Teljesítve',
      'cancelled': 'Törölve'
    };
    return statusMap[status] || status;
  }

  getStatusClass(status: string): string {
    const classMap: { [key: string]: string } = {
      'pending': 'status-pending',
      'processing': 'status-processing',
      'completed': 'status-completed',
      'cancelled': 'status-cancelled'
    };
    return classMap[status] || '';
  }

  getPaymentMethod(method: string): string {
    const methodMap: { [key: string]: string } = {
      'credit_card': 'Bankkártya',
      'cash_on_delivery': 'Utánvét',
      'bank_transfer': 'Átutalás'
    };
    return methodMap[method] || method;
  }

  getPaymentStatusText(isPaid: boolean): string {
    return isPaid ? 'Fizetve' : 'Függő';
  }

  getPaymentStatusClass(isPaid: boolean): string {
    return isPaid ? 'status-completed' : 'status-pending';
  }

  getShippingStatusText(status: string): string {
    const statusMap: { [key: string]: string } = {
      'pending': 'Feldolgozás alatt',
      'shipped': 'Kiszállítva',
      'delivered': 'Kézbesítve'
    };
    return statusMap[status] || status;
  }

  getItemsCount(order: Order): number {
    return order.order_items?.reduce((sum, item) => sum + item.quantity, 0) || 0;
  }
}
