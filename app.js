const express = require('express');
const app = express();
const fs = require('fs');

app.use(express.json());
const products= JSON.parse(fs.readFileSync('./data/products.json', 'utf-8'));

app.get('/api/v1/products', (req, res) => {
    res.status(200).json({
        status: 'success',
        results: products.length,
        data: {
            products
        }
    });
});

app.get('/api/v1/products/:id', (req, res) => {
    console.log(req.params);
   const {id} = req.params;
   const singleProduct = products.find(p => p.id ===Number (id));
   if(!singleProduct){
    return res.status(404).json({
        status: 'fail',
        message: 'Product not found'
    });
   }
   res.status(200).json({
        status: 'success',
        data: {
            product: singleProduct
        }
    });
    res.json("Hello World");
  })

app.patch('/api/v1/products/:id', (req, res) => {
    const id = Number(req.params.id);

    const productToUpdate = products.find(p => p.id === id);

    if (!productToUpdate) {
        return res.status(404).json({ status: 'fail', message: 'Product not found' });
    }

    Object.assign(productToUpdate, req.body);

    fs.writeFile('./data/products.json', JSON.stringify(products, null, 2), err => {
        if (err) {
            return res.status(500).json({ status: 'error', message: 'Could not save' });
        }
        res.status(200).json({
            status: 'success',
            data: { product: productToUpdate }
        });
    });
});
            
        
app.delete('/api/v1/products/:id', (req, res) => {
  
    const id = Number(req.params.id);
    const productIndex = products.findIndex(p => p.id === id);
    
    if (productIndex === -1) {
        return res.status(404).json({
            status: 'fail',
            message: 'Product not found'
        });
    }
  
    products.splice(productIndex, 1);
    
    fs.writeFile('./data/products.json', JSON.stringify(products, null, 2), err => {
        if (err) {
            return res.status(500).json({ status: 'error', message: 'Could not save' });
        }
        res.status(204).json({
            status: 'success',
            data: null
        });
    });
});
app.listen(5000, () => {
    console.log('Server is running on port 5000');
});
app.post('/api/v1/products', (req, res) => {
 console.log(req.body);
const body = req.body;
const newId =products.at(-1).id + 1;
const newproducts={ id: newId, ...body};
products.push(newproducts);
fs.writeFile('./data/products.json', JSON.stringify(products, null, 2), (err) => {
    if(err){
        return res.status(500).json({
            status: 'error',
            message: 'Could not save product'
        });
    }
  });
 res.status(201).json({
    status: 'success',
    data: {
        product: "New Product"
    }
 });
});