const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 4001;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'notification-service' });
});

app.post('/notify', (req, res) => {
  const { orderId, customerName, email, total } = req.body;

  const message = `Здравствуйте, ${customerName || 'покупатель'}! ` +
    `Ваш заказ №${orderId || 'new'} на сумму ${total || 0} руб. принят. ` +
    `Уведомление отправлено на ${email || 'не указанную почту'}.`;

  res.json({
    service: 'notification-service',
    success: true,
    message
  });
});

app.listen(PORT, () => {
  console.log(`Notification service started on port ${PORT}`);
});
