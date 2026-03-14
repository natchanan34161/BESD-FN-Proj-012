const chai = require('chai')
const chaiHttp = require('chai-http')
const server = require('../index')
const expect = chai.expect

chai.use(chaiHttp)

// Unit Tests
describe('Unit Tests', () => {
    // ทดสอบ Route
    it('ควรตอบกลับว่า BACKEND IS WORKING!', (done) => {
        chai.request(server)
            .get('/')
            .end((err, res) => {
                expect(res).to.have.status(200)
                expect(res.text).to.equal('BACKEND IS WORKING!')
                done()
            })
    })
    // ทดสอบว่าถ้าเข้า Route ที่ไม่มีต้องได้ 404
    it('ควรคืนค่า 404 สำหรับหน้าที่ไม่มีอยู่จริง', (done) => {
        chai.request(server)
            .get('/undefined-route')
            .end((err, res) => {
                expect(res).to.have.status(404)
                done()
            })
    })
})

// Integration Test
describe('Integration Tests', () => {
    // ข้อมูลทดสอบ
    const testHouse = {
        houseId: 4,
        ownerFirstName: "Somchai",
        ownerLastName: "Dev",
        ownerTel: "0899999999",
        ownerEmail: "somchai@gmail.com"
    }
    // ทดสอบ CREATE
    describe('POST /house/create', () => {
        it('ควรสร้างข้อมูลสำเร็จและคืนค่า status 201', (done) => {
            chai.request(server)
                .post('/house/create')
                .send(testHouse)
                .end((err, res) => {
                    expect(res).to.have.status(201)
                    expect(res.body).to.have.property('msg').equal('Create OK')
                    done()
                })
        })
    })
    // ทดสอบ GET ALL
    describe('GET /house', () => {
        it('ควรคืนค่าข้อมูลบ้านทั้งหมด', (done) => {
            chai.request(server)
                .get('/house')
                .end((err, res) => {
                    expect(res).to.have.status(200)
                    expect(res.body.result).to.equal(1)
                    expect(res.body.data).to.be.an('array')
                    done()
                })
        })
    })
    // ทดสอบ READ BY ID
    describe('GET /house/:id', () => {
        it('ควรดึงข้อมูลของ ID ที่เพิ่งสร้างไป', (done) => {
            chai.request(server)
                .get(`/house/${testHouse.houseId}`)
                .end((err, res) => {
                    expect(res).to.have.status(200)
                    expect(res.body.data[0].houseId).to.equal(testHouse.houseId)
                    done()
                })
        })
    })
    // ทดสอบการอัปเดต UPDATE
    describe('PUT /house/:id', () => {
        it('ควรอัปเดตชื่อเจ้าของบ้าน', (done) => {
            const updatedData = { ...testHouse, ownerFirstName: "Somsak" }
            chai.request(server)
                .put(`/house/${testHouse.houseId}`)
                .send(updatedData)
                .end((err, res) => {
                    expect(res).to.have.status(200)
                    expect(res.body.msg).to.be.oneOf(['Update OK', 'Nothing changed'])
                    done()
                })
        })
    })
    // ทดสอบการลบ DELETE
    describe('DELETE /house/:id', () => {
        it('ควรลบข้อมูลออกจากระบบ', (done) => {
            chai.request(server)
                .delete(`/house/${testHouse.houseId}`)
                .end((err, res) => {
                    expect(res).to.have.status(200)
                    expect(res.body.msg).to.equal('Delete OK')
                    done()
                })
        })
    })
})