import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Internship } from './models/Internship';
import { Scholarship } from './models/Scholarship';

dotenv.config();

const check = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/internhub');
        const internshipCount = await Internship.countDocuments();
        const scholarshipCount = await Scholarship.countDocuments();
        const activeSchols = await Scholarship.countDocuments({ is_active: true });
        
        console.log('------------------------------------');
        console.log('📊 DATABASE STATUS');
        console.log('------------------------------------');
        console.log(`🔹 Total Internships: ${internshipCount}`);
        console.log(`🔹 Total Scholarships: ${scholarshipCount}`);
        console.log(`🔹 Active Scholarships: ${activeSchols}`);
        console.log('------------------------------------');
        
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

check();
