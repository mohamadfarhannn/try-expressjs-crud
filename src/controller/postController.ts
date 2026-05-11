// prisma: instance atau koneksi dataabse
// Prisma: tipe data dari library prisma, untuk cek error
import { prisma, Prisma } from "../lib/prisma";
import {Request, Response} from 'express';
import { postSchema, updatePostSchema } from "../lib/schema";

const getPosts = async (req:Request, res:Response)=>{
    try{
      const posts = await prisma.post.findMany({
        include: {
          author: {
            select: {
              name: true,
            },
          },
        },
      });

      return res.json({
        success: true,
        status: 200,
        message: 'success retrieve posts',
        data: posts,
      });
        
    } catch(error){
      console.error(error);

      return res.status(500).json({
        success: false,
        status: 500,
        message: 'Get data failed!',
        data: null,
      });
    }
};

const createPost = async (req: Request, res: Response) => {
  try {
    const parse = postSchema.safeParse(req.body)

    if(!parse.success) {
      const errorMessages = parse.error.issues.map(err => `${err.path} - ${err.message}`)

      return res.json({
        success: false,
        message: errorMessages,
        data: null,
      })
    }

    const post = await prisma.post.create({
      data: {
        authorId : parse.data.authorId,
        content: parse.data.content,
        title: parse.data.title,
        published: parse.data.published,
      }
    })

    return res.json({
      success: true,
      status: 200,
      message: 'Created post successfully',
      data: post,
    })
    
  } catch (error) {
    console.error(error);

    if(error instanceof Prisma.PrismaClientKnownRequestError) {
      if(error.code === 'P2003') {
        return res.status(400).json({
          success: false,
          status: 400,
          message: 'Author ID not found in database!',
          data: null,
        })
      }
    }

      return res.status(500).json({
        success: false,
        status: 500,
        message: 'Create post failed!, Internal Server Error',
        data: null,
      });
  }
};

const updatePost = async (req:Request, res:Response) => {
  try {
    const {id} = req.params;
    const parse = updatePostSchema.safeParse(req.body);

    if(!parse.success) {
      const errorMessages = parse.error.issues.map(err => `${err.path} - ${err.message}`);

      return res.json({
        success: false,
        message: errorMessages,
        data: null,
      })
    }

    const post = await prisma.post.update({
      where: {
        id: Number.parseInt(String(id)),
      },
      data: {
        content: parse.data.content,
        title: parse.data.title,
        published: parse.data.published,
      }
    })

    return res.json({
      success: true,
      status: 200,
      message: 'Updated post successfully',
      data: post,
    })
  } catch (error) {
    console.error(error);

    if(error instanceof Prisma.PrismaClientKnownRequestError) {
      if(error.code === 'P2025') {
        return res.status(400).json({
          success: false,
          status: 400,
          message: 'Author ID not found in database!',
          data: null,
        })
      }
    }

      return res.status(500).json({
        success: false,
        status: 500,
        message: 'Create post failed!, Internal Server Error',
        data: null,
      });
  }
}

const deletePost = async (req: Request, res: Response) => {
  try {
    const {id} = req.params;
    const convertedId = Number.parseInt(String(id));

    const post = await prisma.post.findFirst({
      where: {
        id: convertedId,
      }
    }); 

    await prisma.post.delete({
      where: {
        id: convertedId,
      },
    });

    return res.json({
      success: true,
      status: 200,
      message: 'Deleted post successfully',
      data: post,
    })

    
    
  } catch (error) {
    console.error(error);

    if(error instanceof Prisma.PrismaClientKnownRequestError) {
      if(error.code === 'P2025') {
        return res.status(404).json({
          success: false,
          status: 404,
          message: 'Post not found!',
          data: null,
        })
      }
    }

    return res.status(500).json({
      success: false,
      status: 500,
      message: 'Delete post failed!, Internal Server Error',
      data: null,
    });
  }
}

export {
    getPosts,
    createPost,
    updatePost,
    deletePost
};
