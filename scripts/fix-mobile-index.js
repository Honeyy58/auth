const mongoose = require('mongoose');
require('dotenv').config();

const uri = process.env.MONGODB_URI;
if (!uri) {
    console.error('MONGODB_URI is not set. Aborting.');
    process.exit(1);
}

const run = async () => {
    try {
        await mongoose.connect(uri, { dbName: process.env.MONGODB_NAME });
        const coll = mongoose.connection.collection('users');

        try {
            await coll.dropIndex('mobile_1');
            console.log('Dropped legacy index: mobile_1');
        } catch (dropErr) {
            if (dropErr && (dropErr.codeName === 'IndexNotFound' || /index not found/i.test(String(dropErr.message)))) {
                console.log('No legacy index named mobile_1 found (ok).');
            } else {
                console.warn('Could not drop mobile_1 index:', dropErr.message || dropErr);
            }
        }

        await coll.createIndex(
            { mobile: 1 },
            { unique: true, partialFilterExpression: { mobile: { $type: 'string' } } }
        );
        console.log('Ensured partial unique index on `mobile`');

        await mongoose.disconnect();
        console.log('Done.');
        process.exit(0);
    } catch (err) {
        console.error('Index fix failed:', err);
        try { await mongoose.disconnect(); } catch (e) { }
        process.exit(1);
    }
};

run();
