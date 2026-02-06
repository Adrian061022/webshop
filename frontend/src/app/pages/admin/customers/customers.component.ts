import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { Customer } from '../../../core/models';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './customers.component.html',
  styleUrl: './customers.component.css'
})
export class CustomersComponent implements OnInit {
  private apiService = inject(ApiService);
  private fb = inject(FormBuilder);

  customers: Customer[] = [];
  isLoading: boolean = true;
  showModal: boolean = false;
  isEditMode: boolean = false;
  selectedCustomer: Customer | null = null;
  error: string = '';

  customerForm: FormGroup;

  constructor() {
    this.customerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      city: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.loadCustomers();
  }

  loadCustomers() {
    this.isLoading = true;
    this.error = '';

    this.apiService.getCustomers().subscribe({
      next: (data) => {
        this.customers = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Vásárlók betöltése sikertelen:', error);
        this.error = 'Nem sikerült betölteni a vásárlókat!';
        this.isLoading = false;
      }
    });
  }

  openCreateModal() {
    this.isEditMode = false;
    this.selectedCustomer = null;
    this.customerForm.reset();
    this.showModal = true;
  }

  openEditModal(customer: Customer) {
    this.isEditMode = true;
    this.selectedCustomer = customer;
    this.customerForm.patchValue({
      name: customer.name,
      email: customer.email,
      city: customer.city
    });
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.customerForm.reset();
    this.selectedCustomer = null;
  }

  onSubmit() {
    if (this.customerForm.valid) {
      const formData = this.customerForm.value;

      if (this.isEditMode && this.selectedCustomer) {
        // Update existing customer
        this.apiService.updateCustomer(this.selectedCustomer.id, formData).subscribe({
          next: () => {
            this.loadCustomers();
            this.closeModal();
            alert('Vásárló sikeresen frissítve!');
          },
          error: (error) => {
            console.error('Frissítés sikertelen:', error);
            alert('Hiba történt a frissítés során!');
          }
        });
      } else {
        // Create new customer
        this.apiService.createCustomer(formData).subscribe({
          next: () => {
            this.loadCustomers();
            this.closeModal();
            alert('Vásárló sikeresen létrehozva!');
          },
          error: (error) => {
            console.error('Létrehozás sikertelen:', error);
            alert('Hiba történt a létrehozás során!');
          }
        });
      }
    } else {
      Object.keys(this.customerForm.controls).forEach(key => {
        this.customerForm.get(key)?.markAsTouched();
      });
    }
  }

  deleteCustomer(customer: Customer) {
    if (confirm(`Biztosan törli ${customer.name} vásárlót?`)) {
      this.apiService.deleteCustomer(customer.id).subscribe({
        next: () => {
          this.loadCustomers();
          alert('Vásárló sikeresen törölve!');
        },
        error: (error) => {
          console.error('Törlés sikertelen:', error);
          alert('Hiba történt a törlés során!');
        }
      });
    }
  }

  formatDate(dateString: string | undefined): string {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('hu-HU', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  }

  get name() {
    return this.customerForm.get('name');
  }

  get email() {
    return this.customerForm.get('email');
  }

  get city() {
    return this.customerForm.get('city');
  }
}
