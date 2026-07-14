const bcrypt = require('bcrypt');

const password = process.argv[2];
if (!password) {
  console.error('Usage: node scripts/hash-password.js <password>');
  process.exit(1);
}

async function run() {
  const saltRounds = 12;
  const hash = await bcrypt.hash(password, saltRounds);
  console.log('PASSWORD:', password);
  console.log('BCRYPT HASH:', hash);
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
