/**
 * Payment Gateway Routes
 * Configure and manage payment gateways (PayPal, Stripe, Crypto)
 */

const express = require('express');
const router = express.Router();
const { authenticate, requireAdmin } = require('../middleware/auth');
const PaymentGateway = require('../models/PaymentGateway');

// Get all payment gateways
router.get('/', authenticate, requireAdmin, async (req, res) => {
  try {
    const gateways = await PaymentGateway.findAll();
    res.json({ success: true, data: { gateways } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch gateways' });
  }
});

// Configure a gateway
router.post('/configure', authenticate, requireAdmin, async (req, res) => {
  try {
    const { id, name, type, enabled, testMode, credentials, fees } = req.body;
    
    let gateway = await PaymentGateway.findByPk(id);
    
    if (gateway) {
      await gateway.update({
        name,
        type,
        enabled,
        testMode,
        credentials,
        fees,
        configured: true,
      });
    } else {
      gateway = await PaymentGateway.create({
        id,
        name,
        type,
        enabled,
        testMode,
        credentials,
        fees,
        configured: true,
      });
    }
    
    res.json({ success: true, message: 'Gateway configured successfully', data: { gateway } });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to configure gateway' });
  }
});

// Toggle gateway status
router.patch('/:id/toggle', authenticate, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { enabled } = req.body;
    
    const gateway = await PaymentGateway.findByPk(id);
    if (!gateway) {
      return res.status(404).json({ success: false, message: 'Gateway not found' });
    }
    
    await gateway.update({ enabled });
    
    res.json({ success: true, message: `Gateway ${enabled ? 'enabled' : 'disabled'}` });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to update gateway' });
  }
});

// Get gateway statistics
router.get('/stats', authenticate, requireAdmin, async (req, res) => {
  try {
    const stats = {
      totalTransactions: 1234,
      totalVolume: 45678,
      successRate: 98.5,
      avgTransaction: 89.50,
    };
    res.json({ success: true, data: stats });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch stats' });
  }
});

module.exports = router;
