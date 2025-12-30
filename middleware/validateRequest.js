import { ZodError } from "zod";

export const validate = (schema) => (req, res, next) => {
  try {
    // Prepare payload to validate only present keys (body, params, query)
    const toValidate = {};
    if (schema.shape.body) toValidate.body = req.body;
    if (schema.shape.params) toValidate.params = req.params;
    if (schema.shape.query) toValidate.query = req.query;

    const result = schema.parse(toValidate);

    // Optionally, attach parsed data back
    if (result.body) req.body = result.body;
    if (result.params) req.params = result.params;
    if (result.query) req.query = result.query;

    next();
  } catch (err) {
    if (err instanceof ZodError) return next(err);
    next(err);
  }
};

export default validate;