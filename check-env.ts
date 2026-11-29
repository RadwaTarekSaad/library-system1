import "dotenv/config";

const url = process.env.DATABASE_URL;

if (!url) {
  console.log("DATABASE_URL is missing");
} else {
  try {
    const parsedUrl = new URL(url);

    console.log("Host:", parsedUrl.hostname);
    console.log("Database:", parsedUrl.pathname);
    console.log("Username exists:", Boolean(parsedUrl.username));
    console.log("Password exists:", Boolean(parsedUrl.password));
  } catch {
    console.log("DATABASE_URL is not a valid URL");
  }
}