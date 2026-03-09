import mongoose from "mongoose";

// Function to connect to the MongoDB database
const connectDB = async () => {
    try {
        // Event listener for a successful connection
        mongoose.connection.on('connected', () => {
            console.log('Database Connected');
        });

        // Connect to MongoDB using the URI from environment variables
        await mongoose.connect(`${process.env.MONGODB_URI}/job-portal`);

    } catch (error) {
        console.log("Database Connection Error:", error);
    }
}

export default connectDB;