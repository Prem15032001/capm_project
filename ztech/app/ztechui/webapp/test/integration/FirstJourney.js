sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheEmployeeList.iSeeThisPage();
            Then.onTheEmployeeList.onFilterBar().iCheckFilterField("ID");
            Then.onTheEmployeeList.onFilterBar().iCheckFilterField("salary");
            Then.onTheEmployeeList.onTable().iCheckColumns(6, {"ID":{"header":"EMP_ID"},"firstname":{"header":"firstname"},"lastname":{"header":"lastname"},"department":{"header":"department"},"salary":{"header":"Salary"},"email":{"header":"email"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheEmployeeList.onFilterBar().iExecuteSearch();
            
            Then.onTheEmployeeList.onTable().iCheckRows();

            When.onTheEmployeeList.onTable().iPressRow(0);
            Then.onTheEmployeeObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});