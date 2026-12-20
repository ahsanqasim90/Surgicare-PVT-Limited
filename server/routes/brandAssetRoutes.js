import {Router} from 'express';
import crypto from 'crypto';
import fs from 'fs/promises';
import path from 'path';
import {fileURLToPath} from 'url';
import {authorize} from '../middleware/authorize.js';

const router=Router();
const directory=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..','secure-assets');
const assets={
  signature:{file:'brand/muhammad-qasim-signature.png.enc',type:'image/png'},
  stamp:{file:'brand/company-stamp.png.enc',type:'image/png'},
  letterhead:{
    file:'templates/Surgicare_Refined_Letterhead.docx.enc',
    type:'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    download:'Surgicare_Refined_Letterhead.docx'
  }
};

router.use(authorize('Director','Admin','Sales','Accounts','Inventory'));
router.get('/:asset',async(req,res,next)=>{
  try{
    const asset=assets[req.params.asset];
    if(!asset)return res.status(404).json({message:'Brand asset not found.'});
    const keyHex=process.env.BRAND_ASSET_KEY;
    if(!/^[a-f\d]{64}$/i.test(keyHex||''))throw new Error('BRAND_ASSET_KEY is missing or invalid');
    const payload=await fs.readFile(path.join(directory,asset.file));
    const decipher=crypto.createDecipheriv('aes-256-gcm',Buffer.from(keyHex,'hex'),payload.subarray(0,12));
    decipher.setAuthTag(payload.subarray(12,28));
    const decrypted=Buffer.concat([decipher.update(payload.subarray(28)),decipher.final()]);
    res.set({
      'Cache-Control':'private, max-age=300, no-transform',
      'Content-Type':asset.type,
      'X-Content-Type-Options':'nosniff',
      ...(asset.download?{'Content-Disposition':`attachment; filename="${asset.download}"`}:{})
    });
    res.send(decrypted);
  }catch(error){next(error)}
});

export default router;
