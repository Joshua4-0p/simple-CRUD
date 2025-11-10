import { config } from "dotenv";

//when using config(), it will read your .env file, parse the contents, and assign it to process.env
//and to use config() this is the format to follow to use: you first define the path of the file you're
// processing that is config(path:'.env') 
config({ path: `.env.${process.env.NODE_ENV || "development"}.local` })

export const {PORT, NODE_ENV, MONGO_URI} = process.env //meaning we're instead exporting those two constants