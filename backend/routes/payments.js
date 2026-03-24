/**
 * Payment Routes
 * Stripe integration for premium subscriptions
 */

const express = require('express');
const router = express.Router();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const { User, Payment, Subscription } = require('../models');
const { authenticate } = require('../middleware/auth');
const { createPaymentValidation } = require('../middleware/validation');

// Get subscription plans
router.get('/plans', async (req, res) => {
  try {
    const plans = [
      {
        id: 'monthly',
        name: 'Monthly Premium',
        description: 'Full access to all premium features',
        price: 4.99,
        currency: 'USD',
        interval: 'month',
        features: [
          'All translations',
          'All reciters',
          'Offline mode',
          'Ad-free experience',
          'Advanced bookmarks',
          'Priority support',
        ],
        stripePriceId: process.env.STRIPE_MONTHLY_PRICE_ID,
      },
      {
        id: 'yearly',
        name: 'Yearly Premium',
        description: 'Save 40% with annual billing',
        price: 29.99,
        currency: 'USD',
        interval: 'year',
        discount: '40%',
        features: [
          'All translations',
          'All reciters',
          'Offline mode',
          'Ad-free experience',
          'Advanced bookmarks',
          'Priority support',
          'Exclusive content',
        ],
        stripePriceId: process.env.STRIPE_YEARLY_PRICE_ID,
      },
      {
        id: 'lifetime',
        name: 'Lifetime Access',
        description: 'One-time payment, forever access',
        price: 99.99,
        currency: 'USD',
        interval: 'once',
        features: [
          'All translations forever',
          'All reciters forever',
          'Offline mode forever',
          'Ad-free forever',
          'All future features',
          'VIP support',
        ],
        stripePriceId: process.env.STRIPE_LIFETIME_PRICE_ID,
      },
    ];

    res.json({
      success: true,
      data: { plans },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch plans.',
    });
  }
});

// Create subscription
router.post('/subscribe', authenticate, createPaymentValidation, async (req, res) => {
  try {
    const { plan, paymentMethodId } = req.body;
    const user = await User.findByPk(req.userId);

    // Create or get Stripe customer
    let customerId = user.stripeCustomerId;
    if (!customerId) {
      const customer = await stripe.customers.create({
        email: user.email,
        name: user.fullName,
        metadata: {
          userId: user.id,
        },
      });
      customerId = customer.id;
      user.stripeCustomerId = customerId;
      await user.save();
    }

    // Attach payment method to customer
    await stripe.paymentMethods.attach(paymentMethodId, {
      customer: customerId,
    });

    // Set as default payment method
    await stripe.customers.update(customerId, {
      invoice_settings: {
        default_payment_method: paymentMethodId,
      },
    });

    let subscription;
    let stripeSubscription;

    if (plan === 'lifetime') {
      // Create one-time payment for lifetime
      const paymentIntent = await stripe.paymentIntents.create({
        amount: 9999, // $99.99 in cents
        currency: 'usd',
        customer: customerId,
        payment_method: paymentMethodId,
        confirm: true,
        description: 'Quran App Lifetime Access',
        metadata: {
          userId: user.id,
          plan: 'lifetime',
        },
      });

      if (paymentIntent.status === 'succeeded') {
        // Create subscription record
        subscription = await Subscription.create({
          userId: user.id,
          stripeSubscriptionId: paymentIntent.id,
          stripeCustomerId: customerId,
          plan: 'lifetime',
          status: 'active',
          price: 99.99,
          startedAt: new Date(),
          expiresAt: new Date('2099-12-31'),
          autoRenew: false,
        });

        // Update user role
        user.role = 'premium';
        user.premiumExpiresAt = new Date('2099-12-31');
        await user.save();

        // Create payment record
        await Payment.create({
          userId: user.id,
          stripePaymentIntentId: paymentIntent.id,
          amount: 99.99,
          currency: 'USD',
          type: 'oneTime',
          status: 'completed',
          description: 'Lifetime Premium Access',
        });
      }
    } else {
      // Create Stripe subscription
      const priceId = plan === 'monthly' 
        ? process.env.STRIPE_MONTHLY_PRICE_ID 
        : process.env.STRIPE_YEARLY_PRICE_ID;

      stripeSubscription = await stripe.subscriptions.create({
        customer: customerId,
        items: [{ price: priceId }],
        payment_behavior: 'default_incomplete',
        expand: ['latest_invoice.payment_intent'],
        metadata: {
          userId: user.id,
          plan,
        },
      });

      // Confirm the payment
      const paymentIntent = stripeSubscription.latest_invoice.payment_intent;
      
      if (paymentIntent.status === 'requires_confirmation') {
        await stripe.paymentIntents.confirm(paymentIntent.id, {
          payment_method: paymentMethodId,
        });
      }

      // Create subscription record
      subscription = await Subscription.create({
        userId: user.id,
        stripeSubscriptionId: stripeSubscription.id,
        stripeCustomerId: customerId,
        plan,
        status: stripeSubscription.status,
        price: plan === 'monthly' ? 4.99 : 29.99,
        startedAt: new Date(stripeSubscription.current_period_start * 1000),
        expiresAt: new Date(stripeSubscription.current_period_end * 1000),
        autoRenew: true,
      });

      // Update user role
      user.role = 'premium';
      user.premiumExpiresAt = new Date(stripeSubscription.current_period_end * 1000);
      await user.save();
    }

    res.json({
      success: true,
      message: 'Subscription created successfully.',
      data: {
        subscription,
        clientSecret: stripeSubscription?.latest_invoice?.payment_intent?.client_secret,
      },
    });
  } catch (error) {
    console.error('Subscription error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Failed to create subscription.',
    });
  }
});

// Get user subscription
router.get('/subscription', authenticate, async (req, res) => {
  try {
    const subscription = await Subscription.findOne({
      where: { userId: req.userId },
      order: [['createdAt', 'DESC']],
    });

    res.json({
      success: true,
      data: { subscription },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch subscription.',
    });
  }
});

// Cancel subscription
router.post('/cancel', authenticate, async (req, res) => {
  try {
    const subscription = await Subscription.findOne({
      where: { 
        userId: req.userId,
        status: 'active',
      },
    });

    if (!subscription) {
      return res.status(404).json({
        success: false,
        message: 'No active subscription found.',
      });
    }

    if (subscription.plan === 'lifetime') {
      return res.status(400).json({
        success: false,
        message: 'Lifetime subscriptions cannot be cancelled.',
      });
    }

    // Cancel Stripe subscription
    await stripe.subscriptions.cancel(subscription.stripeSubscriptionId);

    // Update local subscription
    subscription.status = 'cancelled';
    subscription.cancelledAt = new Date();
    subscription.autoRenew = false;
    await subscription.save();

    res.json({
      success: true,
      message: 'Subscription cancelled successfully.',
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to cancel subscription.',
    });
  }
});

// Get payment history
router.get('/history', authenticate, async (req, res) => {
  try {
    const payments = await Payment.findAll({
      where: { userId: req.userId },
      order: [['createdAt', 'DESC']],
    });

    res.json({
      success: true,
      data: { payments },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch payment history.',
    });
  }
});

// Stripe webhook
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error('Webhook error:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle events
  switch (event.type) {
    case 'invoice.payment_succeeded':
      const invoice = event.data.object;
      // Update subscription period
      const subscription = await Subscription.findOne({
        where: { stripeSubscriptionId: invoice.subscription },
      });
      if (subscription) {
        subscription.expiresAt = new Date(invoice.lines.data[0].period.end * 1000);
        await subscription.save();

        // Update user
        const user = await User.findByPk(subscription.userId);
        user.premiumExpiresAt = subscription.expiresAt;
        await user.save();
      }
      break;

    case 'customer.subscription.deleted':
      const deletedSub = event.data.object;
      await Subscription.update(
        { status: 'cancelled', cancelledAt: new Date() },
        { where: { stripeSubscriptionId: deletedSub.id } }
      );
      break;

    case 'invoice.payment_failed':
      const failedInvoice = event.data.object;
      await Subscription.update(
        { status: 'past_due' },
        { where: { stripeSubscriptionId: failedInvoice.subscription } }
      );
      break;
  }

  res.json({ received: true });
});

module.exports = router;
