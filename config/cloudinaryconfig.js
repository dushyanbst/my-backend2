const cloudinary = require('cloudinary').v2;

// Configure Cloudinary with environment variables
cloudinary.config({
    // cloud_name: "dswfkshxz",
    // api_key: "246379681198328",
    // api_secret: "xSv3VnqPE5ljKBPhQgX-Ap2DOns",
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

module.exports = cloudinary;
