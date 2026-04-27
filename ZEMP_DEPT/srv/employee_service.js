const cds = require ("@sap/cds");

class ed extends cds.ApplicationService {
    init(){
        const {Employee} = this.entities;

        this.before(['CREATE','UPDATE'],Employee,this.checkValidation);
        this.before('DELETE', Employee, this.checkDelete);
        return super.init();

    }
    checkValidation(req){
        const {firstname,salary} = req.data;
        if(!firstname || !salary){
            req.error('firstname & salary cannot be empty');
            
        }
    }
        checkDelete(req) {
            const {department} = req.data;
            if(!department){
                req.error('The row cannot be deleted');
            }
        }
    
}
module.exports = { ed };