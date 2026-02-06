import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CartService } from '../../core/services/cart.service';
import { ApiService } from '../../core/services/api.service';
import { CartItem, CheckoutData } from '../../core/models';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  checkoutForm!: FormGroup;
  cartItems: CartItem[] = [];
  total: number = 0;
  submitting = false;
  error: string = '';

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private apiService: ApiService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cartItems = this.cartService.getCartItems();
    this.total = this.cartService.getCartTotal();

    if (this.cartItems.length === 0) {
      this.router.navigate(['/cart']);
      return;
    }

    this.checkoutForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      city: ['', [Validators.required]],
      paymentMethod: ['card', [Validators.required]]
    });
  }

  onSubmit(): void {
    if (this.checkoutForm.invalid) {
      Object.keys(this.checkoutForm.controls).forEach(key => {
        this.checkoutForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.submitting = true;
    this.error = '';

    const formValue = this.checkoutForm.value;
    const checkoutData: CheckoutData = {
      customer: {
        name: formValue.name,
        email: formValue.email,
        city: formValue.city
      },
      items: this.cartItems.map(item => ({
        product_id: item.product.id,
        quantity: item.quantity,
        price: item.product.price
      }))
    };

    // Create order
    this.apiService.createOrder(checkoutData).subscribe({
      next: (order) => {
        // Create payment
        this.apiService.createPayment({
          order_id: order.id,
          amount: this.total,
          payment_method: formValue.paymentMethod
        }).subscribe({
          next: (payment) => {
            this.cartService.clearCart();
            this.router.navigate(['/order-confirmation', order.id]);
          },
          error: (error) => {
            console.error('Payment error:', error);
            this.error = 'Hiba történt a fizetés során. Kérjük próbáld újra!';
            this.submitting = false;
          }
        });
      },
      error: (error) => {
        console.error('Order error:', error);
        this.error = 'Hiba történt a rendelés leadása során. Kérjük próbáld újra!';
        this.submitting = false;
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
}
