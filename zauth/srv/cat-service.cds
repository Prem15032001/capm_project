service ShopService {
  // entity Books { 
  //   key ID:Integer; title:String; author:String;
  // }
@requires : 'admin'
  entity owner {
    
    key ownerID : UUID;
    category : String;
    item : String;
  }

  //@requires : 'admin'
  entity customer {
    
    key customerID : UUID;
    name : String;
  
  }

} 
