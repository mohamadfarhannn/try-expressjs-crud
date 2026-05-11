import express, { Request, Response } from 'express';
import bodyParser from 'body-parser';
const app = express();
const port = 3000;

import { postRoutes } from './routes/postRoutes';

//parse request body
app.use(bodyParser.json());
// app.use(bodyParser.urlencoded({ extended: true }));


//route
app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!');
});

//post routes
app.use('/api', postRoutes);

// app.get('/user', (req: Request, res: Response) => {
//   console.log({query : req.query});
  
//   res.send('My Name is Brodi');
// });

// app.get('/server-status', (req: Request, res: Response) => {
//   res.send('Server is running');
// });

// app.post('/login', (req: Request, res: Response) => {
//   console.log({body : req.body});
//   // if(req.body.name === 'farhan' && req.body.password === 'password')
//   // {
//   //   res.send('Login successful');
//   // }
//   // else
//   // {
//   //   res.send('Login failed');
//   // }
//   res.send('Login successful');
// });

// app.put('/username', (req: Request, res: Response) => {
//   console.log({updateData : req.body});
//   res.send('Username updated successfully');
// })

// app.delete('/user/:id', (req: Request, res: Response) => {
//   console.log({params : req.params});
//   res.send('User deleted successfully');
// })

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
