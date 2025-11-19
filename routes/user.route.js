import { Router } from 'express';
import authorize from '../middlewares/auth.middleware.js'
import { getUser, getUsers } from '../controllers/user.controller.js';

const userRouter = Router();

userRouter.get('/', getUsers);
userRouter.get('/:id', authorize , getUser);
userRouter.post('/', (req, res) => res.send({ title: 'CREATE a new User' }));
userRouter.put('/:id', (req, res) =>
  res.send({ title: 'UPDATE a User by ID' })
);
userRouter.delete('/:id', (req, res) =>
  res.send({ title: 'DELETE a User by ID' })
);

export default userRouter;
