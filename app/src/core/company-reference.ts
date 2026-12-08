import generated from './generated/company-reference.json';
import type { CompanyReference } from './company-contract';

/** Yalnız build sırasında üretilir; tarayıcı sunucudan şirket verisi istemez. */
export const companyReference: CompanyReference = generated.reference;
export const companyReferenceRevision = generated.revision;
