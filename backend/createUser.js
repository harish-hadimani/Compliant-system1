const mongoose = require('mongoose');
const User = require('./models/User');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');

dotenv.config();

async function createTestUsers() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('password123', salt);

    // Create student user
    const studentUser = new User({
      name: 'Test Student',
      email: 'test@example.com',
      password: hashedPassword,
      role: 'student',
    });

    // Create admin user
    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'admin',
    });

    // Create staff user
    const staffUser = new User({
      name: 'Staff Member',
      email: 'staff@example.com',
      password: hashedPassword,
      role: 'staff',
    });

    await studentUser.save().catch(() => console.log('Student user already exists'));
    await adminUser.save().catch(() => console.log('Admin user already exists'));
    await staffUser.save().catch(() => console.log('Staff user already exists'));

    console.log('Test users created/verified:');
    console.log('📚 Student - Email: test@example.com, Password: password123');
    console.log('👨‍💼 Admin - Email: admin@example.com, Password: password123');
    console.log('👥 Staff - Email: staff@example.com, Password: password123');
    process.exit(0);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

createTestUsers();