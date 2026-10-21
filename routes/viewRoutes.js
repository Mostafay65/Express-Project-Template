import express from 'express';
import renderReadme from '../utilities/renderReadme.js';

const router = express.Router();

router.get('/', (req, res) => {
  res.render('base', {
    title: 'Home',
    readmeHtml: renderReadme()
  });
});

router.get('/api-docs', (req, res) => {
  res.render('docs', {
    title: 'API Docs',
  });
});

export default router;
