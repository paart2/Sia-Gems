import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import server from './enquiry-app.js';

const root = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(root, 'dist');
const port = Number(process.env.PORT || 5000);

if (fs.existsSync(dist)) {
  server.use('/assets', express.static(path.join(dist, 'assets'), { maxAge: '1y', immutable: true }));
  server.use('/media', express.static(path.join(dist, 'media'), { maxAge: '7d' }));
  server.use('/fonts', express.static(path.join(dist, 'fonts'), { maxAge: '7d' }));
  server.use(express.static(dist, { extensions: ['html'] }));
  server.get('*', (req, res) => {
    if (path.extname(req.path)) return res.sendStatus(404);
    const missing = path.join(dist, '404.html');
    return res.status(404).sendFile(fs.existsSync(missing) ? missing : path.join(dist, 'index.html'));
  });
}
server.listen(port, () => console.log('Sia Gems listening on http://localhost:' + port));

