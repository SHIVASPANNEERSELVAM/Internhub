import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fetchAdzunaInternships } from './services/apiFetch';
import { scrapeInternshala, scrapeLinkedIn, scrapeIndeed, scrapeNaukri } from './scraper/internships';
import { scrapeScholarships, scrapeNSP, scrapeScholarshipOwl } from './scraper/scholarships';
import { Scholarship } from './models/Scholarship';

dotenv.config();

const runSeed = async () => {
    try {
        console.log('🌱 Connecting to MongoDB...');
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/internhub');
        console.log('✅ Connected');

        console.log('⏳ Fetching initial real internships from Adzuna...');
        await fetchAdzunaInternships();

        console.log('🕷️ Running Real-Time Internship Scrapers...');
        await scrapeInternshala();
        await scrapeLinkedIn();
        await scrapeIndeed();
        await scrapeNaukri();

        console.log('🕷️ Running Real-Time Scholarship Scrapers...');
        await scrapeScholarships(); // Buddy4Study Multi
        await scrapeNSP();
        await scrapeScholarshipOwl();

        console.log('🎉 Seeding complete.');
        process.exit(0);
    } catch (err) {
        console.error('❌ Seeding failed:', err);
        process.exit(1);
    }
};

runSeed();
