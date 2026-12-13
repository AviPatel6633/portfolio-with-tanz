const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '../.env') });

const uri = process.env.MONGO_URI;
if (!uri) {
  console.error("ERROR: MONGO_URI is not defined in your .env file.");
  process.exit(1);
}

// Create backups directory if it doesn't exist
const backupsRootDir = path.join(__dirname, '../backups');
if (!fs.existsSync(backupsRootDir)){
    fs.mkdirSync(backupsRootDir);
}

// Create a timestamped folder for this specific backup
const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
const backupDir = path.join(backupsRootDir, `backup-${timestamp}`);

console.log(`Starting database backup...`);
console.log("Connecting to database...");
console.log(`Saving to: ${backupDir}`);

// Command to run mongodump
const command = `mongodump --uri="${uri}" --out="${backupDir}"`;

exec(command, (error, stdout, stderr) => {
  if (error) {
    console.error(`\n❌ Backup Failed!`);
    console.error(`Error details: ${error.message}`);
    console.log(`\nNote: Ensure 'mongodump' is installed on your system (MongoDB Database Tools) and added to your system PATH.`);
    return;
  }
  
  if (stderr && stderr.includes('done dumping')) {
    console.log(stderr); // mongodump outputs progress to stderr
  }

  console.log(`\n✅ Backup completed successfully!`);
  console.log(`📁 Your database backup is stored at: ${backupDir}`);
});
