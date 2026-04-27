namespace zemp;
using { managed } from '@sap/cds/common';

entity employee : managed {
 key ID : Integer;
 firstname : String(10)@mandatory;
 lastname : String(10);
 department : String(10);
 salary : Integer; 
email : String(40)@assert.format :'^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$';
}

