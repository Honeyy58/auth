const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    mobile: {
        type: String,
        required: false,
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    }
}, { timestamps: true });

userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
});

// 🔍 Compare passwords
userSchema.methods.comparePass = async function (password) {
    return await bcrypt.compare(password, this.password);
};


// Create a unique index only for documents that have a string `mobile` value.
// This prevents duplicate-key errors when multiple documents lack `mobile` (or have it undefined/null).
userSchema.index({ mobile: 1 }, { unique: true, partialFilterExpression: { mobile: { $type: 'string' } } });

const UserModel = mongoose.model('User', userSchema);

module.exports = UserModel;