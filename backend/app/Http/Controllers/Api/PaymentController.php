<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Payment;
use App\Models\Order;
use Illuminate\Http\Request;

class PaymentController extends Controller
{
    /**
     * Store a newly created payment
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'order_id' => 'required|exists:orders,id',
            'amount' => 'required|numeric|min:0',
            'payment_method' => 'required|in:card,cash,transfer',
        ]);

        // Check if payment already exists for this order
        $existingPayment = Payment::where('order_id', $validated['order_id'])->first();
        if ($existingPayment) {
            return response()->json(['error' => 'Payment already exists for this order'], 400);
        }

        $payment = Payment::create([
            'order_id' => $validated['order_id'],
            'amount' => $validated['amount'],
            'payment_method' => $validated['payment_method'],
            'status' => 'completed',
            'paid_at' => now(),
        ]);

        // Update order status
        $order = Order::find($validated['order_id']);
        $order->update(['status' => 'processing']);

        return response()->json($payment->load('order'), 201);
    }

    /**
     * Get payment by order ID
     */
    public function getByOrder($orderId)
    {
        $payment = Payment::where('order_id', $orderId)->with('order')->first();
        
        if (!$payment) {
            return response()->json(['message' => 'Payment not found'], 404);
        }

        return response()->json($payment);
    }
}
