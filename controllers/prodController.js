const prodModel = require('../models/prodModel');

exports.getProd = async (req, res) => {
    try {
        const produto = await prodModel.findAll()
        res.json(produto);
    } catch (error) {
        console.log(`Erro ao buscar o produto:`, error);
        res.status(500).json({ error: 'Erro interno ao buscar o produto' });
    }
};

exports.createProd = async (req, res) => {
    const {nomeProd, preco, catProd, modelo, fabricante, estoque, locall} =req.body;

    if(!nomeProd || !preco || !catProd || !modelo || !fabricante || !estoque || !locall){
        return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }
    try{
        const newProd = await prodModel.create(nomeProd, preco, catProd, modelo, fabricante, estoque, locall);
        res.status(201).json(newProd);
    }catch(error){
        console.log(`Erro ao criar o produto:`, error);
        res.status(500).json({ error: 'Erro interno ao criar o produto' });
    }
};

exports.updateProd = async (req, res) => {
    const id = req.params.id;
    const {nomeProd, preco, catProd, modelo, fabricante, estoque, locall} = req.body;

    if(!nomeProd || !preco || !catProd || !modelo || !fabricante || !estoque || !locall){
        return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }
    try{
       const updatedProd = await prodModel.update( id,nomeProd, preco, catProd, modelo, fabricante, estoque, locall);
        
        if(!updatedProd){
            return res.status(404).json({ error: 'Produto não encontrado' });
        }

        res.json(updatedProd);
    }catch (error){
        console.log(`Erro ao atualizar o produto:`, error);
        res.status(500).json({ error: 'Erro interno ao atualizar o produto' });
    }
};

exports.deleteProd = async (req, res) => {
    const {id} = req.params;

    try{
        const deleteProd = await prodModel.delete(id);

        if(!deleteProd){
            return res.status(404).json({ error: 'Produto não encontrado' });
        }

        res.json({message: 'Produto deletado com sucesso', product: deleteProd});
    }catch (error){
        console.log('Erro ao deletar o produto:', error);
        res.status(500).json({ error: 'Erro interno ao deletar o produto' });
    }
};