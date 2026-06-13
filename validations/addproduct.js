const yup = require("yup");

const productSchema = yup.object({
  name: yup
    .string()
    .required("Product name is required")
    .min(3, "Name must be at least 3 characters")
    .max(30, "Name must not exceed 30 characters"),

  description: yup
    .string()
    .required("Product description is required")
    .min(3, "Description must be at least 3 characters"),

  category: yup
    .string()
    .oneOf(
      ["clothes", "sports", "electronics"],
      "Category must be one of: clothes, sports, electronics",
    ),

  price: yup
    .number()
    .required("Price is required")
    .typeError("Price must be a number")
    .positive("Price must be greater than 0")
    .min(1, "Price must be at least 1"),

  quantity: yup
    .number()
    .default(0)
    .typeError("Quantity must be a number")
    .min(0, "Quantity cannot be negative"),  

  image: yup.string().url("Image must be a valid URL")
});

module.exports = productSchema;
