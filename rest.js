const express = require('express');
const router = express.Router();
const store = require('./store');

router.get('/items', (req, res) => {
    let items = store.getAll();

    const search = req.query.search || ''; 
    if (search) {
        items = items.filter(item => 
            item.route.toLowerCase().includes(search.toLowerCase())
        );
    }

    const sort = req.query.sort || 'none';
    if (sort === 'asc') {
        items.sort((a, b) => a.route.localeCompare(b.route));
    } else if (sort === 'desc') {
        items.sort((a, b) => b.route.localeCompare(a.route));
    }

    const page = parseInt(req.query.page) || 1; 
    const limit = 3; 
    
    const totalPages = Math.ceil(items.length / limit);
    
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    
    const paginatedItems = items.slice(startIndex, endIndex);

    res.render('list', { 
        items: paginatedItems, 
        currentPage: page, 
        totalPages: totalPages,
        search: search,
        sort: sort
    });
});

router.get('/items/add', (req, res) => {
    res.render('add');
});

router.get('/items/:id', (req, res) => {
    res.json(store.getById(req.params.id));
});

router.post('/items', (req, res) => {
    store.save(req.body);
    res.redirect('/items');
});

router.get('/items/edit/:id', (req, res) => {
    const item = store.getById(req.params.id);
    res.render('edit', { item });
});

router.post('/items/update/:id', (req, res) => {
    store.update(req.params.id, req.body);
    res.redirect('/items');
});

router.get('/items/delete/:id', (req, res) => {
    store.remove(req.params.id);
    res.redirect('/items');
});

module.exports = router;