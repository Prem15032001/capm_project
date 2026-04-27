const cds = require('@sap/cds');
const axios = require('axios');

module.exports = async function () {

  this.on('getBP', async () => {

    const response = await axios.get(
      'https://sandbox.api.sap.com/s4hanacloud/sap/opu/odata/sap/API_BUSINESS_PARTNER/A_BusinessPartner?$top=50',
      {
        headers: {
          APIKey: 'GtAu2jojmnPJxYPkK4nCzqCTy9ZLzz6s'
        }
      }
    );

    return response.data;
  });

};