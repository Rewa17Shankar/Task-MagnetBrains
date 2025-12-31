// Create to make the Hash Password 

import bcrypt from 'bcryptjs';

const password = '123123';
const salt = await bcrypt.genSalt(10);
const hash = await bcrypt.hash(password, salt);

console.log('\n===================');
console.log('Password:', password);
console.log('Bcrypt Hash:', hash);
console.log('===================\n');
console.log('Copy this hash and update in MongoDB:');
console.log(hash);
