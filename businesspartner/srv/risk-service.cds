using { API_BUSINESS_PARTNER as rm } from '../db/schema';
service RiskService @(path : 'service/risk') {
   // @odata.draft.enabled
    @readonly entity BusinessPartners as projection on rm.A_BusinessPartner; 
}