const cds = require("@sap/cds");

module.exports = cds.service.impl(async function () {

  const { BusinessPartners } = this.entities;

  const BPsrv = await cds.connect.to("API_BUSINESS_PARTNER");

  this.on("READ", BusinessPartners, async (req) => {
    req.query.where({
      LastName: { '!=': '' },
      FirstName: { '!=': '' }
    });

    return BPsrv.transaction(req).send({
      query: req.query,
      headers: {
        apikey: process.env.apikey,
      },
    });
  });

});