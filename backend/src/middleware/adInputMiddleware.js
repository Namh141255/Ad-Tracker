import * as yup from 'yup';

export async function adInputMiddleware(ctx, next) {
  const schema = yup.object({
    id: yup.string().required(),
    title: yup.string().required(),
    body: yup.string().required(),
    pageName: yup.string().required(),
  });

  try {
    await schema.validate(ctx.request.body);
    await next();
  } catch (err) {
    ctx.status = 400;
    ctx.body = {
      success: false,
      errors: err.errors
    };
  }
}
