const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({
    tuitionFees: {
      online: 15000,
      limitedFTF: 20000,
    },
    paymentSchemes: [
      {
        scheme: 'Full Payment',
        discount: '5% discount',
        online: 14250,
        limitedFTF: 19000,
      },
      {
        scheme: 'Installment (2x)',
        note: 'Pay in 2 equal payments',
        online: 7500,
        limitedFTF: 10000,
      },
      {
        scheme: 'Installment (4x)',
        note: 'Pay in 4 equal payments',
        online: 3750,
        limitedFTF: 5000,
      },
    ]
  });
});

module.exports = router;