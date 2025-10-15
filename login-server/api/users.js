const express = require('express');
const mongoose = require('mongoose');
const router = express.Router();
const Users = require('../models/users');

router.get('/', async (_, res) => {
  const users = await Users.find({});
  return res.send(users);
});

router.get('/:id', async (req, res) => {
  const id = req.params.id;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).send({
      error: 'id invalid',
    });
  }

  const user = await Users.findById(id);

  if (!user) {
    return res.status(404).send({
      message: 'user not found',
    });
  } else {
    return res.send(user);
  }
  return res.status
});

// Tarea 14.
// Considerar: códigos http, errores

// Creacion de usuario (POST)
router.post('/', async (req, res) => {
  try {
    const user = new Users(req.body);
    await user.save();
    return res.status(201).send(user);
  } catch (error) {
    return res.status(400).send ({error: error.message});
  }
});

// Editar para usuaruo (PUT)
router.put('/:id', async (req, res) => {
  const id = req.params.id;
  if(!mongoose.Types.ObjectId.isValid(id)){
    return res.status(400).send({error: 'id invalid'});
  }
  try {
    const user = await Users.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    });
    if(!user) {
      return res.status(404).send({message: 'user not found'});
    }
    return res.status(user);
    } catch (error) {
      return res.status(400).send({error: error.message});
    }
});

// Eliminar usuarios (DELETE)
router.delete('/:id', async (req, res) => {
  const id = req.oarams.id;
  if(!mongoose.Types.ObjectId.isValid(id)) {
    return res.status (400).send({error: 'id invalid'});
  }
  try {
    const user = await Users.findByIdAndDelete(id);
    if (!user) {
      return res.status(404).send({message: 'user not found'});
    }
    return res.send({message: 'user deleted successfully'});
  } catch (error) {
    return res.status(500).send({eroor: error.message});
  }
});

module.exports = router;
