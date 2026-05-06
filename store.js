const fs = require('fs');
const path = './db.json';

module.exports = {
    getAll: () => JSON.parse(fs.readFileSync(path, 'utf8')),
    getById: (id) => {
        const data = JSON.parse(fs.readFileSync(path, 'utf8'));
        return data.find(item => item.id === id);
    },
    save: (newItem) => {
        const data = JSON.parse(fs.readFileSync(path, 'utf8'));
        data.push(newItem);
        fs.writeFileSync(path, JSON.stringify(data, null, 2));
    },
    update: (id, updatedItem) => {
        let data = JSON.parse(fs.readFileSync(path, 'utf8'));
        data = data.map(item => item.id === id ? { ...updatedItem, id } : item);
        fs.writeFileSync(path, JSON.stringify(data, null, 2));
    },
    remove: (id) => {
        let data = JSON.parse(fs.readFileSync(path, 'utf8'));
        data = data.filter(item => item.id !== id);
        fs.writeFileSync(path, JSON.stringify(data, null, 2));
    }
};