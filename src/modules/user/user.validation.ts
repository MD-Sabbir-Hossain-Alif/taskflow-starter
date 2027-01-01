import { z } from "zod";

export const createUserSchema = z.object({
	name: z
		.string({ error: "Name must be a text value" })
		.trim()
		.min(1, { error: "Name is required" })
		.max(255, { error: "Name cannot exceed 255 caracters" }),
	age: z
		.int({ error: "Age must be a valid integer" })
		.min(0, { error: "Age cannot be negative" }),
	email: z
		.email({ error: "Please provide a valid email address" })
		.max(255, { error: "Email cannot exceed 255 characters" })
		.toLowerCase(),
	phone: z
		.string({ error: "Phone number must be a text value" })
		.trim()
		.regex(/^(\+8801|8801|01)[3-9]\d{8}$/, {
			error: "Please provide a valid Bangladesh mobile number",
		}),
});

export const updateUserSchema = createUserSchema
	.exactPartial()
	.refine((data) => Object.keys(data).length > 0, {
		error: "At least one field required to update",
	});

export type CreateUserInputType = z.infer<typeof createUserSchema>;
export type UpdateUserInputType = z.infer<typeof updateUserSchema>;
