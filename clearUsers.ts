import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User } from './models/User';

dotenv.config();

const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/internhub';

mongoose.connect(mongoUri)
    .then(async () => {
        console.log('🌱 Connected to DB');
        const userRes = await User.deleteMany({});
        console.log(`✅ Deleted ${userRes.deletedCount} users.`);
        process.exit(0);
    })
    .catch(err => {
        console.error('❌ Error clearing users:', err);
        process.exit(1);
    });
