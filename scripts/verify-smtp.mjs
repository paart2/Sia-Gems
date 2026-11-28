import { makeTransport } from '../mail.js';

const connectionOnly = process.argv.includes('--connection-only');
const transport = makeTransport({ connectionOnly });
if (!transport) {
  console.error(connectionOnly ? 'The SMTP host or port is missing or invalid.' : 'SMTP is incomplete. Check the sender, recipient, and SMTP app password in the root .env.');
  process.exitCode = 1;
} else {
  try {
    await transport.verify();
    console.log(connectionOnly ? 'SMTP connection and greeting verified. Authentication was skipped.' : 'SMTP connection and configured authentication verified. No email was sent.');
  } catch (error) {
    console.error('SMTP verification failed (' + (error.code || error.name) + '). No email was sent.');
    process.exitCode = 1;
  } finally {
    transport.close();
  }
}

