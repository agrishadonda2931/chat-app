// pages/login.tsx
import React, { useState } from 'react';
import { useRouter } from 'next/router';
import { cookies } from 'next/headers';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();
    const cookiesStore = cookies()
    const name = cookiesStore.get('cookie_name').value();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();

        const response = await fetch('https://needitlit.com/api/v1/authenticate/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': '4mpdt1potl7j7gpa4q6pEXNbTiaLcoFxoJD9v0e8vKku2HR0Kz9Mn8oZ20Z',
            },
            body: JSON.stringify({
                email: email,
                password: password,
                user_type: 'CUSTOMER',
            }),
        });

        const data = await response.json();

        if (response.ok && data.access) {
            localStorage.setItem('token', data.access);
            localStorage.setItem('username', data.username);
            localStorage.setItem('user_type', data.user_type);
            router.push('/order');
        } else {
            alert('Login failed. Please check credentials.');
        }
    };


    return (
        <div className="container mx-auto mt-20">
            <h1 className="text-2xl font-bold mb-4">Login Form</h1>
            <form onSubmit={handleLogin} className="space-y-4">
                <div>
                    <label>Email: </label>
                    <input
                        type="email"
                        value={email}
                        className="border px-2 py-1"
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>Password: </label>
                    <input
                        type="password"
                        value={password}
                        className="border px-2 py-1"
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label>User Type: </label>
                    <input
                        type="text"
                        value="Customer"
                        readOnly
                        className="border px-2 py-1"
                    />
                </div>
                <button
                    type="submit"
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                    Login
                </button>
            </form>
        </div>
    );
};

export default Login;
