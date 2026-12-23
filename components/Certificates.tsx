import CertificateGallery from "./CertificateGallery";
import { content } from '@/lib/content'
// import CertificateGallery from "./CertificateGallery";

/**
 * Certificates grid. Data lives in lib/content.ts (`certificates`).
 * Renders nothing when the list is empty.
 */
export function Certificates() {
  if (content.certificates.length === 0) return null

  return <CertificateGallery />;
}
