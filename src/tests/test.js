import request from 'supertest';
import app from '../src/app.js';

describe('POST /users/register', () => {
  it('should pass validation for correct data', async () => {
    const res = await request(app)
      .post('/api/users/register')
      .send({
        user: {
          role: 'admin',
          adminCode: 'SECRET123',
          profile: {
            name: 'Zakaria',
            address: { country: 'Morocco', postalCode: '46000' }
          }
        }
      });
    expect(res.statusCode).toBe(201);
    expect(res.body.message).toBe('User validated successfully');
  });

  it('should fail validation for forbidden fields', async () => {
    const res = await request(app)
      .post('/users/register')
      .send({
        user: {
          role: 'user',
          adminCode: 'SECRET123',
          profile: {
            name: 'Zakaria',
            address: { country: 'France', postalCode: '12345' }
          }
        }
      });
    expect(res.statusCode).toBe(400);
    expect(res.body.errors.length).toBeGreaterThan(0);
  });
});
