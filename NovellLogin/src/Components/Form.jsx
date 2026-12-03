import { useState } from "react";

export default function Form() {
    const [formData, setFormData] = useState({
        username: "",
        password: "",
        city: "",
        webserver: "",
        role: "",
        mail: false,
        payroll: false,
        selfservice: false
    });

    const handChange = (e) => {
        const {name, value, type, checked} = e.target

        setFormData({...formData, [name]: type === 'checkbox' ? checked : value})
    }

    const submitChange = (e) => {
        e.preventDefault()
        console.log(formData)
    }

    const resetForm = () => {
        setFormData({
            username: "",
            password: "",
            city: "",
            webserver: "",
            role: "",
            mail: false,
            payroll: false,
            selfservice: false
        });
    };
    
    return (
        <div className="container">
            <h1>Novell Services Login</h1>

            <form action="#" method="post" onSubmit={submitChange}>
                <div className="form-row">
                    <div className="label-col">Username:</div>
                    <div className="input-col">
                        <input type="text" name="username" value={formData.username} onChange={handChange}/>
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col">Password:</div>
                    <div className="input-col">
                        <input type="password" name="password" value={formData.password} onChange={handChange}/>
                    </div>
                </div>

                <div className="form-row">
                    <div className="label-col">
                        City of<br />Employment:
                    </div>
                    <div className="input-col">
                        <input type="text" name="city" value={formData.city} onChange={handChange}/>
                    </div>
                </div>

                <div className="form-row">
                    <div
                        className="label-col"
                        style={{ paddingTop: "5px" }}
                    >
                        Web server:
                    </div>
                    <div className="input-col">
                        <select name="webserver" value={formData.webserver} onChange={handChange}>
                            <option value="">-- Choose a server --</option>
                            <option value="server1">Server 1</option>
                            <option value="server2">Server 2</option>
                        </select>
                    </div>
                </div>

                <br />

                <div className="form-row split-layout">
                    <div className="label-col">
                        Please specify<br />your role:
                    </div>
                    <div className="input-col radio-group">
                        <label>
                            <input type="radio" name="role" value="admin" checked={formData.role === 'admin'} onChange={handChange}/> Admin
                        </label>
                        <label>
                            <input type="radio" name="role" value="engineer" checked={formData.role === 'engineer'} onChange={handChange}/> Engineer
                        </label>
                        <label>
                            <input type="radio" name="role" value="manager" checked={formData.role === 'manager'} onChange={handChange}/> Manager
                        </label>
                        <label>
                            <input type="radio" name="role" value="guest" checked={formData.role === 'guest'} onChange={handChange}/> Guest
                        </label>
                    </div>
                </div>

                <br />

                <div className="form-row split-layout">
                    <div className="label-col">
                        Single Sign-on<br />to the following
                    </div>
                    <div className="input-col checkbox-group">
                        <label>
                            <input type="checkbox" name="mail" value="mail" checked={formData.mail} onChange={handChange}/> Mail
                        </label>
                        <label>
                            <input type="checkbox" name="payroll" value="payroll" checked={formData.payroll} onChange={handChange} /> Payroll
                        </label>
                        <label>
                            <input type="checkbox" name="selfservice" value="selfservice" checked={formData.selfservice} onChange={handChange} /> Self-service
                        </label>
                    </div>
                </div>

                <div className="button-row">
                    <input type="submit" value="Login" />
                    <input type="reset" value="Reset" onClick={resetForm}/>
                </div>
            </form>
        </div>
    );
}
