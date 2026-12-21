import {useEffect,useState} from 'react';
import {companyDetails} from '../data/company';
import api from '../services/api';

function ProtectedBrandAsset({asset,className,alt}){
  const [src,setSrc]=useState('');

  useEffect(()=>{
    let active=true;
    let objectUrl='';
    api.getBlob(`/brand-assets/${asset}`).then(blob=>{
      if(!active)return;
      objectUrl=URL.createObjectURL(blob);
      setSrc(objectUrl);
    }).catch(()=>{});
    return ()=>{
      active=false;
      if(objectUrl)URL.revokeObjectURL(objectUrl);
    };
  },[asset]);

  return src?<img className={className} src={src} alt={alt}/>:null;
}

export function PrintLetterhead(){
  return <>
    <div className="document-watermark" aria-hidden="true">
      <img src="/images/brand/surgicare-letterhead-logo.png" alt=""/>
    </div>
    <header className="document-letterhead">
      <img src="/images/brand/surgicare-letterhead-logo.png" alt="Surgicare"/>
      <div className="document-letterhead-meta">
        <b>Medical &amp; Surgical Supplies</b>
        <span>NTN {companyDetails.ntn}</span>
        <span>GST / STRN {companyDetails.strn}</span>
      </div>
    </header>
  </>;
}

export function PrintAuthorization({label='Authorized by Surgicare'}){
  return <section className="print-authorization" aria-label={label}>
    <div className="authorization-copy">
      <span>{label}</span>
      <ProtectedBrandAsset asset="signature" className="authorized-signature" alt="Muhammad Qasim signature"/>
      <b>Muhammad Qasim</b>
      <small>Founder &amp; CEO · Authorized Signatory</small>
    </div>
    <ProtectedBrandAsset asset="stamp" className="company-stamp" alt="Official Surgicare stamp"/>
  </section>;
}

export function PrintDocumentFooter(){
  return <footer className="document-company-footer">
    <span>{companyDetails.address}</span>
    <span>{companyDetails.phones.join(' · ')} · {companyDetails.email}</span>
    <span>surgicarepk.vercel.app</span>
  </footer>;
}
