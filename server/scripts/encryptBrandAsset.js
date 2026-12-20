import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const serverDirectory=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const envPath=path.join(serverDirectory,'.env');
const [inputPath,outputPath]=process.argv.slice(2).map(value=>value&&path.resolve(value));

if(!inputPath||!outputPath)throw new Error('Usage: node encryptBrandAsset.js <input> <output>');

const envText=fs.existsSync(envPath)?fs.readFileSync(envPath,'utf8'):'';
let keyHex=envText.match(/^BRAND_ASSET_KEY=([a-f\d]{64})$/mi)?.[1];
if(!keyHex){
  keyHex=crypto.randomBytes(32).toString('hex');
  const separator=envText&&!envText.endsWith('\n')?'\n':'';
  fs.appendFileSync(envPath,`${separator}BRAND_ASSET_KEY=${keyHex}\n`,{encoding:'utf8',mode:0o600});
  console.log('Generated a private brand asset key in server/.env.');
}

const iv=crypto.randomBytes(12);
const cipher=crypto.createCipheriv('aes-256-gcm',Buffer.from(keyHex,'hex'),iv);
const encrypted=Buffer.concat([cipher.update(fs.readFileSync(inputPath)),cipher.final()]);
const authTag=cipher.getAuthTag();
fs.mkdirSync(path.dirname(outputPath),{recursive:true});
fs.writeFileSync(outputPath,Buffer.concat([iv,authTag,encrypted]));
console.log(`Encrypted ${path.basename(inputPath)} -> ${path.basename(outputPath)}`);
