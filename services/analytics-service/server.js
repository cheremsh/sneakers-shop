const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 4002;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'analytics-service' });
});

app.post('/analytics/order', (req, res) => {
  const { orders } = req.body;
  const orderList = Array.isArray(orders) ? orders : [];

  const totalOrders = orderList.length;
  const totalRevenue = orderList.reduce((sum, order) => sum + Number(order.total || 0), 0);
  const averageOrder = totalOrders > 0 ? totalRevenue / totalOrders : 0;

  res.json({
    service: 'analytics-service',
    totalOrders,
    totalRevenue,
    averageOrder
  });
});

app.listen(PORT, () => {
  console.log(`Analytics service started on port ${PORT}`);
});
