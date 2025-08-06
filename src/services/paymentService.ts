import Stripe from 'stripe';

/**
 * Payment service using Stripe for handling payments.
 */
class PaymentService {
  private stripe: Stripe;

  constructor() {
    this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2020-08-27' });
  }

  /**
   * Function to create a payment intent.
   * @param amount Amount to be charged
   * @param currency Currency of the payment
   */
  async createPaymentIntent(amount: number, currency: string) {
    try {
      const paymentIntent = await this.stripe.paymentIntents.create({
        amount,
        currency
      });
      return paymentIntent;
    } catch (error) {
      console.error('Error creating payment intent:', error);
      throw error;
    }
  }
}

export default new PaymentService();