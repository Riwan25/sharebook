import z from 'zod';

export const Date$ = z.union([
  z.date(),
  z.string().transform((date) => new Date(date)),
]);

export const Post$ = z.object({
  id: z.number(),
  title: z.string(),
  description: z.string(),
  url: z.string(),
  createdDate: Date$,
  like: z.number(),
  location: z.string().nullable(),
});
export type Post = z.infer<typeof Post$>;

export const CreatePost$ = Post$.omit({
  id: true,
  createdDate: true,
  like: true,
});
export type CreatePost = z.infer<typeof CreatePost$>;

export const UpdatePost$ = Post$.omit({
  id: true,
  createdDate: true,
});

export type UpdatePost = z.infer<typeof UpdatePost$>;
