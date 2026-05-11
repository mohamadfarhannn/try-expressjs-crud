// Alur permintaan data 
// 1. client request ke router ini
// 2. controller akan di proses 
// 2.a. Cek di schema.ts validasi apakah data valid
// 2.b. jika valid akan di proses lebih lanjut
// 3. schema.database, buat simpan ke database 


import {Router} from "express";
import { createPost, getPosts, updatePost, deletePost } from "../controller/postController";

// Post 
const postRoutes = Router();
postRoutes.get('/posts', getPosts);
postRoutes.post('/posts', createPost);
postRoutes.put('/posts/:id', updatePost);
postRoutes.delete('/posts/:id', deletePost);


export { postRoutes };