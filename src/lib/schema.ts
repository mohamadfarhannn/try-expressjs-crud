// File ini buat validasi schema data request yang masuk ke controller
import z from 'zod';

const postSchema = z.object({
  title: z.string({
   error: (issue) => issue.input === undefined ? "required" : "must be a string"
  }).min(3, "min 3 chars").max(100, "max 100 chars"),
  authorId: z.number({
    error: (issue) => issue.input === undefined ? "required" : "must be a number"
  }),
  content: z.string({
    error: (issue) => issue.input === undefined ? "required" : "must be a string"
  }),
  published: z.boolean({
    error: (issue) => issue.input === undefined ? "required" : "must be a boolean"
  }),
});

const updatePostSchema = postSchema.omit({ authorId: true })

export {
    postSchema,
    updatePostSchema
};