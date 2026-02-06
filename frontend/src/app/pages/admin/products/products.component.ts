import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ApiService } from '../../../core/services/api.service';
import { Product, Category } from '../../../core/models';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit {
  private apiService = inject(ApiService);
  private fb = inject(FormBuilder);

  products: Product[] = [];
  categories: Category[] = [];
  isLoading: boolean = true;
  showModal: boolean = false;
  isEditMode: boolean = false;
  selectedProduct: Product | null = null;
  error: string = '';

  productForm: FormGroup;

  constructor() {
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(0)]],
      stock: ['', [Validators.required, Validators.min(0)]],
      image_url: ['', Validators.required],
      category_id: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.loadProducts();
    this.loadCategories();
  }

  loadProducts() {
    this.isLoading = true;
    this.error = '';

    this.apiService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Termékek betöltése sikertelen:', error);
        this.error = 'Nem sikerült betölteni a termékeket!';
        this.isLoading = false;
      }
    });
  }

  loadCategories() {
    this.apiService.getCategories().subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: (error) => {
        console.error('Kategóriák betöltése sikertelen:', error);
      }
    });
  }

  openCreateModal() {
    this.isEditMode = false;
    this.selectedProduct = null;
    this.productForm.reset();
    this.showModal = true;
  }

  openEditModal(product: Product) {
    this.isEditMode = true;
    this.selectedProduct = product;
    this.productForm.patchValue({
      name: product.name,
      description: product.description,
      price: product.price,
      stock: product.stock,
      image_url: product.image_url,
      category_id: product.category_id
    });
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
    this.productForm.reset();
    this.selectedProduct = null;
  }

  onSubmit() {
    if (this.productForm.valid) {
      const formData = this.productForm.value;

      if (this.isEditMode && this.selectedProduct) {
        // Update existing product
        this.apiService.updateProduct(this.selectedProduct.id, formData).subscribe({
          next: () => {
            this.loadProducts();
            this.closeModal();
            alert('Termék sikeresen frissítve!');
          },
          error: (error) => {
            console.error('Frissítés sikertelen:', error);
            alert('Hiba történt a frissítés során!');
          }
        });
      } else {
        // Create new product
        this.apiService.createProduct(formData).subscribe({
          next: () => {
            this.loadProducts();
            this.closeModal();
            alert('Termék sikeresen létrehozva!');
          },
          error: (error) => {
            console.error('Létrehozás sikertelen:', error);
            alert('Hiba történt a létrehozás során!');
          }
        });
      }
    } else {
      Object.keys(this.productForm.controls).forEach(key => {
        this.productForm.get(key)?.markAsTouched();
      });
    }
  }

  deleteProduct(product: Product) {
    if (confirm(`Biztosan törli a(z) "${product.name}" terméket?`)) {
      this.apiService.deleteProduct(product.id).subscribe({
        next: () => {
          this.loadProducts();
          alert('Termék sikeresen törölve!');
        },
        error: (error) => {
          console.error('Törlés sikertelen:', error);
          alert('Hiba történt a törlés során!');
        }
      });
    }
  }

  formatPrice(price: number): string {
    return new Intl.NumberFormat('hu-HU', {
      style: 'currency',
      currency: 'HUF',
      minimumFractionDigits: 0
    }).format(price);
  }

  getCategoryName(categoryId: number | null): string {
    if (!categoryId) return 'N/A';
    const category = this.categories.find(c => c.id === categoryId);
    return category ? category.name : 'N/A';
  }

  get name() {
    return this.productForm.get('name');
  }

  get description() {
    return this.productForm.get('description');
  }

  get price() {
    return this.productForm.get('price');
  }

  get stock() {
    return this.productForm.get('stock');
  }

  get image_url() {
    return this.productForm.get('image_url');
  }

  get category_id() {
    return this.productForm.get('category_id');
  }
}
