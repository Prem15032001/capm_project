using {API_BUSINESS_PARTNER as bpapi} from '../srv/external/API_BUSINESS_PARTNER';
 
service BPsrv {
 
    entity BusinessPartner as projection on bpapi.A_BusinessPartner;
 
}