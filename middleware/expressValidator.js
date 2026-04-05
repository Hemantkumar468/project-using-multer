// Please don't change the pre-written code
// Import the necessary modules here
import { body, validationResult } from 'express-validator';

export const formValidation = async (req, res, next) => {
  // Write your code here
  const rules = [
    body('name').notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Enter a valid email'),
    body('profileImage').custom((value, { req }) => {
      if (!req.file) {
        throw new Error('Profile image is required');
      }
      return true;
    }),
  ];

  // 2. Run the validation rules against the request
  await Promise.all(rules.map((rule) => rule.run(req)));

  // 3. Collect and handle errors
  const validationErrors = validationResult(req);
  if (!validationErrors.isEmpty()) {
    // Returning the first error message as per the requirements
    return res.status(400).render('add-product', {
      errorMessage: validationErrors.array()[0].msg,
    });
  }

  next();
};
