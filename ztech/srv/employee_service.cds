using { zemp as emp } from '../db/employee';

service ed {
     // @requires: 'authenticated-user'
    @odata.draft.enabled
    // @restrict: [
    //     {
    //         grant: ['READ'],
    //         to: ['RiskViewer']
    //     },
    //     {
    //         grant: ['*'],
    //         to: ['RiskManager']
    //     }
    // ]
    @requires : 'admin'
    entity Employee as projection on emp.employee 
    {
        *,
        case 
            when salary > 70000 then 3
            else 1
        end as salaryCriticality : Integer
    };
 

}


annotate emp.employee with @UI.LineItem : [
  { Value: ID ,Label : 'EMP_ID'},
    { Value: firstname },
    { Value: lastname },
    { Value: department },
    { Value: salary,Label : 'Salary',Criticality : salaryCriticality },
    { Value: email}
] ;


annotate emp.employee with @UI.SelectionFields:[
  ID,
  salary
] ;

annotate emp.employee with {
  ID @Common.ValueList : {
    CollectionPath : 'Employee',
    Parameters : [
      {
        $Type : 'Common.ValueListParameterInOut',
        LocalDataProperty : ID,
        ValueListProperty : 'ID'
      }
    ]
  }
};

annotate emp.employee with @UI.Identification#Hello : [
    { Value : ID,Label : 'Employee ID' },
    { Value : firstname,Label : 'FirstName', },
    { Value : lastname,Label : 'LastName' }
  ];

  annotate emp.employee with @UI.Identification#Hi : [
    { Value: department,Label : 'Dept', },
    { Value : salary ,Label : 'Salary',Criticality : salaryCriticality},
    //{ Value : email ,Label : 'Email'}
  ] ;
  

annotate emp.employee with @UI.Facets : [
  {
    $Type : 'UI.ReferenceFacet',
    Label: 'Basic Information',
    Target : '@UI.Identification#Hello',
  },
  {
    $Type : 'UI.ReferenceFacet',
    Label : 'Additional Info',
    Target : '@UI.Identification#Hi'
  }
] ;
