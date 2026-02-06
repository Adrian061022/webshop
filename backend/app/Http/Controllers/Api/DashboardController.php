<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Customer;
use App\Models\Order;
use App\Models\Payment;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    /**
     * Get dashboard statistics
     */
    public function index()
    {
        // Total customers
        $totalCustomers = Customer::count();

        // Total orders
        $totalOrders = Order::count();

        // Total revenue (sum of completed payments)
        $totalRevenue = Payment::where('status', 'completed')->sum('amount');

        // Latest 5 orders with customer info and payment status
        $latestOrders = Order::with(['customer', 'payment'])
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get()
            ->map(function ($order) {
                return [
                    'order_id' => $order->id,
                    'customer_name' => $order->customer ? $order->customer->name : 'Ismeretlen vásárló',
                    'order_date' => $order->created_at->format('Y-m-d H:i:s'),
                    'total_amount' => $order->total_amount,
                    'payment_status' => $order->payment ? $order->payment->status : 'no_payment',
                    'is_paid' => $order->payment && $order->payment->status === 'completed',
                ];
            });

        return response()->json([
            'total_customers' => $totalCustomers,
            'total_orders' => $totalOrders,
            'total_revenue' => number_format($totalRevenue, 2, '.', ''),
            'latest_orders' => $latestOrders,
        ]);
    }
}
