const request = require('supertest');
const express = require('express');

const app = express();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Sample Routes for Testing
app.get('/login', (req, res) => {
    res.status(200).send('Login Page');
});

app.get('/signup', (req, res) => {
    res.status(200).send('Signup Page');
});

app.post('/login', (req, res) => {

    const { email, password } = req.body;

    if (email && password) {
        return res.status(200).send('Login Successful');
    }

    res.status(400).send('Missing Fields');
});

// TESTS
describe('Authentication Routes', () => {

    // Test Login Page
    test('GET /login should return status 200', async () => {

        const response = await request(app).get('/login');

        expect(response.statusCode).toBe(200);

        expect(response.text).toBe('Login Page');
    });

    // Test Signup Page
    test('GET /signup should return status 200', async () => {

        const response = await request(app).get('/signup');

        expect(response.statusCode).toBe(200);

        expect(response.text).toBe('Signup Page');
    });

    // Test Login Success
    test('POST /login should login user', async () => {

        const response = await request(app)
        .post('/login')
        .send({
            email: 'test@test.com',
            password: '123456'
        });

        expect(response.statusCode).toBe(200);

        expect(response.text).toBe('Login Successful');
    });

    // Test Missing Fields
    test('POST /login should fail with missing fields', async () => {

        const response = await request(app)
        .post('/login')
        .send({
            email: ''
        });

        expect(response.statusCode).toBe(400);

        expect(response.text).toBe('Missing Fields');
    });

});