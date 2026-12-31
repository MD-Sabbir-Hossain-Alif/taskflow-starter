import { z } from "zod";

export const createUserSchema = z.object({
	name: z.string().trim().min(1).max(255),
	age: z.int().min(0),
	email: z.email().max(255).toLowerCase(),
	phone: z
		.string()
		.trim()
		.regex(/^(\+8801|8801|01)[3-9]\d{8}$/, "Invalid Bangladesh phone number"),
});
