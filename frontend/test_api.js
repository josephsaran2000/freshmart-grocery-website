async function go() {
    const res = await fetch('http://localhost:8080/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            name: "Node Test",
            email: "nodetest2@example.com",
            password: "password123",
            role: "ROLE_USER"
        })
    });
    console.log(res.status, res.statusText);
    const text = await res.text();
    console.log(text);
}
go();
