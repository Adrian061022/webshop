<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Customer;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $query = Order::with(['customer', 'orderItems.product', 'payment', 'shipping']);

        // Filter by customer name if provided
        if ($request->has('customer_name') && $request->customer_name) {
            $query->whereHas('customer', function ($q) use ($request) {
                $q->where('name', 'like', '%' . $request->customer_name . '%');
            });
        }

        // Filter by date if provided
        if ($request->has('date') && $request->date) {
            $query->whereDate('created_at', $request->date);
        }

        $orders = $query->orderBy('created_at', 'desc')->get()->map(function ($order) {
            return [
                'order_id' => $order->id,
                'order_date' => $order->created_at->format('Y-m-d H:i:s'),
                'customer_name' => $order->customer ? $order->customer->name : 'Ismeretlen vásárló',
                'customer_email' => $order->customer ? $order->customer->email : null,
                'items_count' => $order->orderItems->count(),
                'total_amount' => $order->total_amount,
                'payment_status' => $order->payment ? $order->payment->status : 'no_payment',
                'is_paid' => $order->payment && $order->payment->status === 'completed',
                'shipping_status' => $order->shipping ? $order->shipping->status : 'no_shipping',
                'is_shipped' => $order->shipping && $order->shipping->status === 'delivered',
                'status' => $order->status,
            ];
        });

        return response()->json($orders);
    }

    /**
     * Store a newly created resource in storage (Create order from customer frontend)
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'customer.name' => 'required|string|max:255',
            'customer.email' => 'required|email',
            'customer.city' => 'nullable|string|max:255',
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.price' => 'required|numeric|min:0',
        ]);

        DB::beginTransaction();

        try {
            // Create or find customer
            $customer = Customer::firstOrCreate(
                ['email' => $validated['customer']['email']],
                [
                    'name' => $validated['customer']['name'],
                    'city' => $validated['customer']['city'] ?? null,
                ]
            );

            // Calculate total amount
            $totalAmount = collect($validated['items'])->sum(function ($item) {
                return $item['price'] * $item['quantity'];
            });

            // Create order
            $order = Order::create([
                'customer_id' => $customer->id,
                'total_amount' => $totalAmount,
                'status' => 'pending',
            ]);

            // Create order items
            foreach ($validated['items'] as $item) {
                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $item['product_id'],
                    'quantity' => $item['quantity'],
                    'price' => $item['price'],
                ]);
            }

            DB::commit();

            return response()->json($order->load(['customer', 'orderItems.product']), 201);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json(['error' => 'Order creation failed', 'message' => $e->getMessage()], 500);
        }
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $order = Order::with(['customer', 'orderItems.product', 'payment', 'shipping'])->findOrFail($id);
        return response()->json($order);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $order = Order::findOrFail($id);

        $validated = $request->validate([
            'status' => 'sometimes|required|in:pending,processing,completed,cancelled',
        ]);

        $order->update($validated);

        return response()->json($order->load(['customer', 'orderItems.product', 'payment', 'shipping']));
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $order = Order::findOrFail($id);
        $order->delete();

        return response()->json(['message' => 'Order deleted successfully'], 200);
    }
}
