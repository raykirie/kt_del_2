const express = require('express');
const helmet = require('helmet');

const { JSDOM } = require('jsdom');
const createDOMPurify = require('dompurify');

const window = new JSDOM('').window;
const DOMPurify = createDOMPurify(window);

const app = express();

app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');

// CSP защита 
app.use(
  helmet.contentSecurityPolicy({
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'"],
    },
  })
);

const comments = [];

app.get('/', (req, res) => {
  res.render('index', { comments });
});

app.post('/comment', (req, res) => {
  let text = req.body.text;

  if (text.length > 200) {
    return res.send('Комментарий слишком длинный');
  }

  comments.push(text);

  // ЗАЩИТА 
  // const cleanText = DOMPurify.sanitize(text);
  // comments.push(cleanText);

  res.redirect('/');
});

app.listen(3000, () => console.log('http://localhost:3000'));
