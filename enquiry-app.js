import express from 'express';
import compression from 'compression';
import { formatEnquiry, mailbox, makeTransport, recipient, sender } from './mail.js';
import inventory from './src/data/catalogue.json' with { type: 'json' };

const server = express();
const transport = makeTransport();

server.disable('x-powered-by');
server.use(compression());
server.use('/api', express.json({ limit: '12kb' }));
server.get('/api/health', (_req, res) => res.json({ status: 'online', enquiryConfigured: Boolean(transport) }));

const required = {
  enquire: ['name', 'email', 'message'],
  bespoke: ['firstName', 'lastName', 'email', 'visionDescription'],
  warranty: ['firstName', 'lastName', 'email', 'referenceNumber', 'placeOfPurchase', 'dateOfPurchase'],
};
const fields = {
  name: 'Name', firstName: 'First name', lastName: 'Last name', email: 'Email', phone: 'Phone or WhatsApp',
  contactMethod: 'Preferred contact method', interest: 'Interest', message: 'Message',
  jewelryType: 'Jewellery type', visionDescription: 'Design idea', budget: 'Budget', metalPreference: 'Metal preference',
  address: 'Address', city: 'City', state: 'State', zipCode: 'Postal code', referenceNumber: 'Reference',
  placeOfPurchase: 'Place of purchase', dateOfPurchase: 'Date of purchase',
};
const subject = { enquire: 'Website enquiry', bespoke: 'Bespoke design enquiry', warranty: 'Warranty registration' };

server.post('/api/:kind', async (req, res, next) => {
  const kind = req.params.kind;
  if (!Object.hasOwn(required, kind)) return next();
  const payload = req.body && typeof req.body === 'object' ? req.body : {};
  const input = Object.fromEntries(Object.keys(fields).map((key) => [key, typeof payload[key] === 'string' ? payload[key].trim() : '']));
  if (required[kind].some((key) => !input[key]) || input.email.length > 254 || !mailbox.test(input.email)) {
    return res.status(400).json({ success: false, error: 'Please enter a valid email address and complete the required fields.' });
  }
  if (Object.entries(input).some(([key, value]) => value.length > (['message', 'visionDescription'].includes(key) ? 3000 : 254))) {
    return res.status(400).json({ success: false, error: 'One or more fields exceed their maximum length.' });
  }
  const product = payload.productSlug && inventory.products.find((item) => item.slug === payload.productSlug);
  if (payload.productSlug && !product) {
    return res.status(400).json({ success: false, error: 'The selected piece could not be found.' });
  }
  if (!transport) {
    return res.status(503).json({ success: false, error: 'The form is unavailable right now. Please email ' + 'info@siagems.com' + '.' });
  }
  const productUrl = product ? 'https://siagems.com/product/' + product.slug + '/' : undefined;
  const rows = Object.entries(input).filter(([, value]) => value).map(([key, value]) => [fields[key], value]);
  if (product) rows.unshift(['Piece', product.title], ['Reference', product.reference], ['Product page', productUrl]);
  const title = product ? 'Product enquiry' : subject[kind];
  try {
    const result = await transport.sendMail({
      from: { name: 'Sia Gems Website', address: sender },
      to: { name: 'Sia Gems', address: recipient },
      replyTo: { name: '', address: input.email },
      subject: title + (product ? ' – ' + product.title.replace(/[\r\n]+/g, ' ') : ''),
      ...formatEnquiry({ title, rows, productUrl }),
    });
    if (!result.accepted.some((address) => address.toLowerCase() === recipient.toLowerCase())) throw new Error('Recipient not accepted');
    return res.json({ success: true, message: kind === 'warranty' ? 'Your registration has been sent to Sia Gems.' : 'Your enquiry has been sent to Sia Gems.' });
  } catch (error) {
    console.error('Mail delivery failed:', error.code || error.name);
    return res.status(502).json({ success: false, error: 'The message could not be sent. Please try again or email ' + 'info@siagems.com' + '.' });
  }
});

server.use('/api', (_req, res) => res.status(404).json({ success: false, error: 'Endpoint unavailable.' }));
server.use('/api', (err, _req, res, _next) => {
  res.status(err.status === 413 ? 413 : 400).json({ success: false, error: 'The request could not be read.' });
});

export default server;
