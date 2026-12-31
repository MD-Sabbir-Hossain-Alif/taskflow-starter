import "dotenv/config";

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
	throw new Error("db url is missing in .env");
}

export const env = {
	DATABASE_URL,
	PORT: Number(process.env.PORT ?? 9000),
};
