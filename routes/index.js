var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function (req, res, next) {
  try {
    res.render('index', { title: 'Downtown Donuts' });
  } catch (error) {
    next(error);
  }
});

/* Get menu page. */
router.get('/menu', function (req, res) {
  res.render('menu', { title: 'Menu | Downtown Donuts' });
});

/* Get about page. */
router.get('/about', function (req, res) {
  res.render('about', { title: 'About Us | Downtown Donuts' });
});

/* Get comments page. Load the ten most recent customer comments, newest first. */
router.get('/comments', function (req, res) {
  const sql = `
    SELECT name, comment_text, created_at
    FROM comments
    ORDER BY created_at DESC, id DESC
    LIMIT 10
  `;

  req.db.query(sql, function (err, comments) {
    if (err) {
      console.error('Error loading comments:', err);
      return res.status(500).render('comments', {
        title: 'Customer Comments | Downtown Donuts',
        loadError: 'We couldn’t load the comments. Please try again in a moment.'
      });
    }

    res.render('comments', {
      title: 'Customer Comments | Downtown Donuts',
      comments: comments
    });
  });
});

/* Display customer comments in pages of ten, newest first. */
router.get('/comments', function (req, res) {
  const page = Number(req.query.page || 1);
  const pageSize = 10;
  const offset = (page - 1) * pageSize;

  if (!Number.isSafeInteger(page) || page < 1 || !Number.isSafeInteger(offset)) {
    return res.redirect('/comments');
  }

  const sql = `
    SELECT name, comment_text, created_at
    FROM comments
    ORDER BY created_at DESC, id DESC
    LIMIT ? OFFSET ?
  `;

  req.db.query(sql, [pageSize + 1, offset], function (err, rows) {
    const title = 'Customer Comments | Downtown Donuts';

    if (err) {
      console.error('Error loading comments:', err);
      return res.status(500).render('comments', {
        title,
        loadError: 'We couldn’t load the comments. Please try again in a moment.'
      });
    }

    if (page > 1 && rows.length === 0) {
      return res.redirect('/comments');
    }

    res.render('comments', {
      title,
      comments: rows.slice(0, pageSize),
      page,
      hasOlder: rows.length > pageSize
    });
  });
});

router.post('/create', function (req, res, next) {
    const { task } = req.body;
    try {
      req.db.query('INSERT INTO todos (task) VALUES (?);', [task], (err, results) => {
        if (err) {
          console.error('Error adding todo:', err);
          return res.status(500).send('Error adding todo');
        }
        console.log('Todo added successfully:', results);
        // Redirect to the home page after adding
        res.redirect('/');
      });
    } catch (error) {
      console.error('Error adding todo:', error);
      res.status(500).send('Error adding todo');
    }
});

router.post('/delete', function (req, res, next) {
    const { id } = req.body;
    try {
      req.db.query('DELETE FROM todos WHERE id = ?;', [id], (err, results) => {
        if (err) {
          console.error('Error deleting todo:', err);
          return res.status(500).send('Error deleting todo');
        }
        console.log('Todo deleted successfully:', results);
        // Redirect to the home page after deletion
        res.redirect('/');
    });
    }catch (error) {
        console.error('Error deleting todo:', error);
        res.status(500).send('Error deleting todo:');
    }
});

module.exports = router;