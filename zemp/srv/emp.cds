using { odata } from './external/odata';
 
service EmployeetDetail{
    entity EmployeeSet as select from odata.ZEMPLOYEESet{
        EMP_ID,
        EMP_NAME,
        DEPT_NO
 
    }
}
 
 