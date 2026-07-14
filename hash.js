const bcrypt = require('bcrypt');

async function run() {
  const password = 'admin@123'; // 👈 set new password here
  const hash = await bcrypt.hash(password, 12);

  console.log(hash);
}

run();