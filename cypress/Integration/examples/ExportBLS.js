/// <reference types="cypress" />
import * as XLSX from 'xlsx'
beforeEach(()=>{
    cy.clearAllSessionStorage()
    cy.clearAllCookies()
    cy.login()
})
describe("Altitude Export test", () => {
    it("Validate the export functionality", () => {
        let searchItem ="altitude"
        let AltitudeValue ="Altitude Options"
        console.log("Bluestar Test Case Execution");
        cy.intercept('GET', '**/get/AltitudeMultiplier').as('altitudeMul')
        cy.contains(/Utilities/).click()
        cy.contains(/Masters/).click()
        cy.get("label").should('be.visible').and('have.text','Select Master Type')
        cy.get('p-select').click()
        cy.get('input[role="searchbox"]').type(searchItem)
        cy.get('ul').find("p-selectitem").then((item)=>{
            expect(item.length).to.eq(1)
            cy.get(item).find("li").should('contain.text',AltitudeValue)
            cy.contains(AltitudeValue).click()
            // Storing Altitude as key and capacityMultiplier & powerMultiplier as values in an object
            cy.wait("@altitudeMul").its("response.body").then((response)=>{
                let apiData =response.map((item)=>({
                    "Altitude (ft)": item.altitude,
                    "Capacity Multiplier": item.capacityMultiplier,
                    "Power Multiplier": item.powerMultiplier
                }))
               console.warn(apiData);
               cy.wrap(apiData).as("apiAltitudeData")
            })
        })
        cy.get('p-button[ptooltip="Export to Excel"]').click()
        cy.contains(/Altitude Options exported successfully/i).should('be.visible')
        cy.readFile('cypress/downloads/Altitude Options.xlsx', 'binary').then((file) => {
           // Basic file existence and size check
           expect(file).to.exist
           expect(file.length).to.be.greaterThan(0)
       // Quick Excel structure verification
        const workbook = XLSX.read(file, { type: 'binary' })
        expect(workbook.SheetNames).to.have.length.greaterThan(0)
        const worksheet = workbook.Sheets[workbook.SheetNames[0]]
        const excelData = XLSX.utils.sheet_to_json(worksheet)
        console.log("excelData");
        console.warn(excelData);
       // Quick count verification
        cy.get("@apiAltitudeData").then((apiData)=>{
           expect(excelData).to.have.length(apiData.length)
            // SORT BOTH ARRAYS BY ALTITUDE BEFORE COMPARISON
        const sortedApiData = apiData.sort((a, b) => a["Altitude (ft)"] - b["Altitude (ft)"])
        const sortedExcelData = excelData.sort((a, b) => a["Altitude (ft)"] - b["Altitude (ft)"])
        console.log("Sorted API Data:", sortedApiData)
        console.log("Sorted Excel Data:", sortedExcelData)
        // METHOD 1: Row-by-row comparison
        sortedExcelData.forEach((excelRow, index) => {
            const apiRow = sortedApiData[index]
            expect(excelRow["Altitude (ft)"]).to.equal(apiRow["Altitude (ft)"],
                `Altitude match at index ${index}`)
            expect(parseFloat(excelRow["Capacity Multiplier"])).to.eq(
                apiRow["Capacity Multiplier"],
                `Capacity Multiplier match at index ${index} at altitude ${apiRow["Altitude (ft)"]}`)
            expect(parseFloat(excelRow["Power Multiplier"])).to.eq(
                apiRow["Power Multiplier"],
                `Power Multiplier match at index ${index} at altitude ${apiRow["Altitude (ft)"]}`)
        })
         })
      })
    })
})