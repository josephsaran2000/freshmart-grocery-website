async function go() {
    try {
        const res = await fetch('http://localhost:5176/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: "Vite Proxy Test",
                email: "proxysave@example.com",
                password: "password123",
                role: "ROLE_USER"
            })
        });
        console.log("Status:", res.status, res.statusText);
        const text = await res.text();
        console.log("Body:", text);
    } catch (e) {
        console.error("Fetch failed:", e);
    }
}
go();
