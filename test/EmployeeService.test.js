const cds = require('@sap/cds')

const { GET, POST, expect, axios } = cds.test (__dirname+'/..')
axios.defaults.auth = { username: 'alice', password: '' }

describe('EmployeeService OData APIs', () => {

  it('serves EmployeeService.Employee', async () => {
    const { data } = await GET `/odata/v4/employee/Employee ${{ params: { $select: 'ID,nameFirst' } }}`
    expect(data.value).to.containSubset([
      {"ID":"30869425-fcd3-4b11-a94b-081c98ec45ff","nameFirst":"nameFirst-30869425"},
    ])
  })

})
