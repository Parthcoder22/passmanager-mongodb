import React, { useState, useRef, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';
import showIcon from '../assets/icons/show.svg'; // Adjust the dots (../) depending on your file structure
import hideIcon from '../assets/icons/hide.svg';
import copyIcon from '../assets/icons/copy.svg';


const Manager = () => {
    // Simple state to handle form inputs (ready for your backend integration)
    const [form, setForm] = useState({ site: '', username: '', password: '' });
    const [passwordArray, setpasswordArray] = useState([])
    const passRef = useRef()
    const passShowRef = useRef()

    const getpassword = async () => {
        let req = await fetch('http://localhost:3000');
        let passwords = await req.json()
        setpasswordArray(passwords)
    }


    useEffect(() => {
        getpassword();
    }, [])


    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const savePassword = async () => {
        // Add your saving logic / localStorage code here
        if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {

            await fetch("http://localhost:3000/", {
                method: "DELETE",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({ id: form.id })
            })


            const newPasswordRecord = { ...form, id: uuidv4() };
            console.log("Saving credentials:", newPasswordRecord);
            setForm({ site: '', username: '', password: '' }); // Clear inputs after save
            setpasswordArray([...passwordArray, newPasswordRecord])
            // localStorage.setItem('passwords', JSON.stringify([...passwordArray, newPasswordRecord]))
            console.log([...passwordArray, newPasswordRecord]);
            let res = await fetch("http://localhost:3000/", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(newPasswordRecord) })
            toast('Password saved!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",

            });
        } else {
            toast('Error:Password not saved!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
            });

        }
    };
    const deletePassword = async (id) => {
        let confirmm = confirm("Do you really want to delete Password?");
        if (confirmm) {
            setpasswordArray(passwordArray.filter(item => item.id !== id))
            // localStorage.setItem('passwords', JSON.stringify(passwordArray.filter(item => item.id !== id)))
            // console.log(`deleting id ${id}`);

            await fetch("http://localhost:3000/", {
                method: "DELETE",
                headers: { "content-type": "application/json" },
                body: JSON.stringify({ id })
            })

            toast('Password deleted successfully!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
            });
        }
    };
    const editPassword = async (id) => {
        setForm({ ...passwordArray.filter(i => i.id === id)[0], id: id }); // Clear inputs after save
        setpasswordArray(passwordArray.filter(i => i.id !== id))
        console.log(`editing id ${id}`);
    };


    const showPassword = () => {
        if (passRef.current.src === hideIcon) {
            passRef.current.src = showIcon;
            passShowRef.current.type = 'password';
        } else {
            alert("showing password!!!")
            passRef.current.src = hideIcon;
            passShowRef.current.type = 'text';
        }
    }

    const copyText = (text) => {
        toast('copied to clipboard!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
        });
        navigator.clipboard.writeText(text);
    }


    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />


            <div className="w-full px-4 md:px-8 flex-grow">

                <div className="w-full max-w-4xl mx-auto my-10 p-6 bg-white rounded-2xl shadow-xl border border-pink-100">
                    {/* Header Section */}
                    <div className="text-center mb-8">
                        <h1 className="text-4xl font-extrabold text-pink-600 tracking-tight">
                            <span className='text-slate-700'>&lt;</span>
                            Pass<span className="text-slate-700">OP</span>
                            <span className='text-slate-700'>/&gt;</span>
                        </h1>
                        <p className="text-pink-500 font-medium mt-1">Your Password Manager</p>
                    </div>

                    {/* Input Form */}
                    <div className="flex flex-col gap-4">
                        {/* First Row: Website URL */}
                        <input
                            type="text"
                            name="site"
                            value={form.site}
                            onChange={handleChange}
                            placeholder="Enter website URL (e.g., facebook.com)"
                            className="w-full px-4 py-2 rounded-full border text-slate-700 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                        />

                        {/* Second Row: Username & Password split */}
                        <div className="flex flex-col md:flex-row gap-4">
                            <input
                                type="text"
                                name="username"
                                value={form.username}
                                onChange={handleChange}
                                placeholder="Enter Username/Email"
                                className="w-full md:w-1/2 px-4 py-2 rounded-full border text-slate-700 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                            />
                            <div className="relative w-full md:w-1/2">
                                <input
                                    ref={passShowRef}
                                    type="password"
                                    name="password"
                                    value={form.password}
                                    onChange={handleChange}
                                    placeholder="Enter Password"
                                    className="w-full px-4 py-2 rounded-full border border-pink-200 text-slate-700 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all"
                                />
                                {/* Positioned cleanly on the right side inside the input */}
                                <span onClick={showPassword} className="absolute right-4 top-2.5 text-sm text-pink-600 font-medium cursor-pointer select-none hover:text-pink-700">
                                    <img ref={passRef} src={showIcon} alt="sjow" />
                                </span>
                            </div>

                        </div>

                        {/* Action Button */}
                        <div className="flex justify-center mt-4">
                            <button
                                onClick={savePassword}
                                className="flex items-center gap-2 bg-pink-600 hover:bg-pink-700 text-white font-bold px-6 py-2.5 rounded-full shadow-lg hover:shadow-pink-300/50 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                            >
                                <lord-icon
                                    src="https://cdn.lordicon.com/efxgwrkc.json"
                                    trigger="hover"
                                    colors="primary:#ffffff"
                                >
                                </lord-icon>   Add Password
                            </button>
                        </div>
                    </div>


                    <hr className="border-pink-100 mb-8 m-8" />

                    {/* Passwords Display Section */}
                    <div className="passwords">
                        <h2 className="text-2xl font-bold text-slate-700 mb-4">Your Saved Credentials</h2>

                        {passwordArray.length === 0 ? (
                            /* Empty State */
                            <div className="bg-pink-50 border border-pink-200 text-pink-700 px-4 py-4 rounded-xl text-center font-medium">
                                No passwords to show. Secure your first account above!
                            </div>
                        ) : (
                            /* Table Layout */
                            <div className="overflow-x-auto rounded-xl border border-pink-100 shadow-sm">
                                <table className="w-full text-left border-collapse bg-white">
                                    <thead className="bg-pink-600 text-white text-sm uppercase tracking-wider">
                                        <tr>
                                            <th className="py-3 px-5">Site URL</th>
                                            <th className="py-3 px-5">Username</th>
                                            <th className="py-3 px-5">Password</th>
                                            <th className="py-3 px-5 text-center">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-pink-50 text-slate-700 text-sm">
                                        {passwordArray.map((item, index) => (
                                            <tr key={index} className="hover:bg-pink-50/50 transition-colors">
                                                <td className="py-3.5 px-5 font-medium break-all ">
                                                    <div className="flex justify-between items-center" >

                                                        <a href={`https://${item.site}`} target="_blank" rel="noreferrer" className="text-pink-600 hover:underline">
                                                            {item.site}
                                                        </a>
                                                        <img className='cursor-pointer' src={copyIcon} alt="copy" onClick={() => copyText(item.site)} />
                                                    </div>
                                                </td>
                                                <td className="py-3.5 px-5 break-all ">
                                                    <div className="flex justify-between items-center" >
                                                        {item.username}
                                                        <img className='cursor-pointer' src={copyIcon} alt="copy" onClick={() => copyText(item.username)} />
                                                    </div>
                                                </td>
                                                <td className="py-3.5 px-5 font-mono">
                                                    <div className="flex justify-between items-center" >
                                                        {"•".repeat(item.password.length)}
                                                        <img className='cursor-pointer' src={copyIcon} alt="copy" onClick={() => copyText(item.password)} />
                                                    </div>
                                                </td>
                                                <td className="py-3.5 px-5 text-center">
                                                    <div className="flex items-center justify-center gap-3">
                                                        <button onClick={() => editPassword(item.id)}
                                                            className="
                                                        text-slate-500 hover:text-pink-600 font-medium text-xs  hover:bg-pink-100 px-2 py-1 rounded transition-colors">
                                                            <lord-icon
                                                                src="https://cdn.lordicon.com/fikcyfpp.json"
                                                                trigger="hover"
                                                            >
                                                            </lord-icon>
                                                        </button>
                                                        <button
                                                            onClick={() => deletePassword(item.id)}
                                                            className="text-red-500 hover:text-red-700 font-medium text-xs  hover:bg-red-100 px-2 py-1 rounded transition-colors"
                                                        >
                                                            <lord-icon
                                                                src="https://cdn.lordicon.com/jzinekkv.json"
                                                                trigger="hover"
                                                            >
                                                            </lord-icon>
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>

                </div>
            </div >
        </>
    );

};

export default Manager;