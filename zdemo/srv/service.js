module.exports = async function () {
 
  const external = await cds.connect.to('API_BUSINESS_PARTNER');
 
  this.on('READ', 'BusinessPartner', async (req) => {
 
    return external.run({
      SELECT: {
        from: { ref: ['API_BUSINESS_PARTNER.A_BusinessPartner'] },
        columns: [
          { ref: ['BusinessPartner'] },
          { ref: ['BusinessPartnerFullName'] }
        ],
        limit: { rows: { val: 20 } }
      }
    });
 
  });
 
};