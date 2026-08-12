

const API_BASE = 'http://localhost:3001/api';
let adminToken = '';
let testProductId = null;

const assert = (condition, message) => {
  if (!condition) {
    console.error(`❌ FAILED: ${message}`);
    process.exit(1);
  } else {
    console.log(`✅ PASSED: ${message}`);
  }
};

async function runTests() {
  console.log('--- STARTING GEMINI SMART INVENTORY COPILOT TEST SUITE ---\n');

  try {

    console.log('\n== 2. AUTHENTICATION TESTS ==');
    // Invalid Login
    const invalidRes = await fetch(`${API_BASE}/auth`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: 'fake', password: 'wrongpassword' })
    });
    assert(invalidRes.status === 401, 'Invalid login rejected');

    // Admin Login
    const adminRes = await fetch(`${API_BASE}/auth`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: 'lav', password: 'password123' })
    });
    const adminData = await adminRes.json();
    assert(adminRes.ok && adminData.user.role === 'Admin', 'Admin login successful');
    adminToken = adminData.token;

    // Manager Login
    const managerRes = await fetch(`${API_BASE}/auth`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: 'prince', password: 'password123' })
    });
    const managerData = await managerRes.json();
    assert(managerRes.ok && managerData.user.role === 'Manager', 'Manager login successful');

    // Staff Login
    const staffRes = await fetch(`${API_BASE}/auth`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: 'nitish', password: 'password123' })
    });
    const staffData = await staffRes.json();
    assert(staffRes.ok && staffData.user.role === 'Staff', 'Staff login successful');

    console.log('\n== 3. BACKEND CRUD TESTS ==');
    // POST
    const createRes = await fetch(`${API_BASE}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${adminToken}` },
      body: JSON.stringify({ name: 'Test Product', sku: 'TEST-123', category: 'Test', price: 9.99 })
    });
    const createdData = await createRes.json();
    assert(createRes.status === 201, 'POST /products created successfully');
    testProductId = createdData.id;

    // GET
    const getRes = await fetch(`${API_BASE}/products/${testProductId}`, {
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    const getData = await getRes.json();
    assert(getRes.ok && getData.name === 'Test Product', 'GET /products/:id retrieved successfully');

    // PUT
    const putRes = await fetch(`${API_BASE}/products/${testProductId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${adminToken}` },
      body: JSON.stringify({ price: 19.99 })
    });
    assert(putRes.ok, 'PUT /products/:id updated successfully');

    // DELETE
    const delRes = await fetch(`${API_BASE}/products/${testProductId}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${adminToken}` }
    });
    assert(delRes.ok, 'DELETE /products/:id deleted successfully');

    console.log('\n== 4. AI & GEMINI API TESTS ==');
    // Test AI endpoints (will likely return 500 if key is missing, which is expected for tests without key)
    const questions = [
      { q: "Which products are low in stock?", label: 'Low-stock question' },
      { q: "Which supplier has the most delayed orders?", label: 'Supplier question' },
      { q: "Which products should we reorder first?", label: 'Order question' },
      { q: "Who is the CEO of Google?", label: 'Unknown question' }
    ];

    for (let item of questions) {
      const aiRes = await fetch(`${API_BASE}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${adminToken}` },
        body: JSON.stringify({ question: item.q })
      });
      
      const aiData = await aiRes.json();
      if (aiRes.status === 500 && aiData.error.includes('GEMINI_API_KEY')) {
        console.log(`⚠️  SKIPPED: ${item.label} - GEMINI_API_KEY missing. Gemini API routing works, but auth failed.`);
      } else if (aiRes.ok) {
        assert(true, `${item.label} answered successfully via Gemini API`);
      } else {
        assert(false, `${item.label} failed: ${aiData.error}`);
      }
    }

    console.log('\n--- ALL TESTS COMPLETED SUCCESSFULLY ---');
    process.exit(0);
  } catch (err) {
    console.error('Test suite failed with an exception:', err);
    process.exit(1);
  }
}

runTests();
