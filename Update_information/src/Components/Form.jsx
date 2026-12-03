import { useState } from "react";

export default function Form() {

    const [formData, setFormData] = useState({
        firstname: '',
        lastname: '',
        sport: '',
        gender: '',
        state: '',
        old: false,
        car: []
    })

    const handleChange = (e) => {
        const {name, value, type, checked} = e.target

        if (type === 'checkbox' && name === 'car') {
            setFormData(prev => ({...prev, car: checked ? [...prev.car, value] : prev.car.filter(item => item !== value)
            }))
        } else if (type === 'checkbox') {
            setFormData(prev => ({...prev, old: checked
            }))
        } else {
            setFormData(prev => ({...prev, [name]: value
            }))
        }
    }

    const submitChange = (e) => {
        e.preventDefault()
        console.log(formData)
    }

    return (
        <>
            <h1>Update Information</h1>
            <p>Use the form below to edit your information.</p>

            <div className="form-container">
                <div className="label">First name:</div>
                <div>
                    <input type="text" name="firstname" value={formData.firstname} onChange={handleChange} />
                </div>

                <div className="label">Last name:</div>
                <div>
                    <input type="text" name="lastname" value={formData.lastname} onChange={handleChange} />
                </div>

                <div className="label">Favorite sport:</div>
                <div>
                    <select name="sport" value={formData.sport} onChange={handleChange}>
                        <option value="basketball">basketball</option>
                        <option value="football">football</option>
                        <option value="soccer">soccer</option>
                        <option value="tennis">tennis</option>
                    </select>
                </div>

                <div className="label">Gender:</div>
                <div className="options-group">
                    <label>
                        <input type="radio" name="gender" value="male" checked={formData.gender === 'male'} onChange={handleChange}/> male
                    </label>
                    <label>
                        <input type="radio" name="gender" value="female" checked={formData.gender === 'female'} onChange={handleChange}/> female
                    </label>
                    <label>
                        <input type="radio" name="gender" value="notsure" checked={formData.gender === 'notsure'} onChange={handleChange} /> not sure
                    </label>
                </div>

                <div className="label">State resident:</div>
                <div>
                    <select name="state" value={formData.state} onChange={handleChange}>
                        <option value="kansas">Kansas</option>
                        <option value="texas">Texas</option>
                        <option value="california">California</option>
                        <option value="newyork">New York</option>
                    </select>
                </div>

                <div></div>
                <div className="options-group">
                    <label>
                        <input type="checkbox" name="old" value="21+" checked={formData.old} onChange={handleChange}/> 21 or older
                    </label>
                </div>

                <div className="label">Car models owned:</div>
                <div className="options-group">
                    <label>
                        <input type="checkbox" name="car" value="ford" checked={formData.car.includes('ford')} onChange={handleChange}/> Ford
                    </label>
                    <label>
                        <input type="checkbox" name="car" value="chrysler" checked={formData.car.includes('chrysler')} onChange={handleChange}/> Chrysler
                    </label>
                    <label>
                        <input type="checkbox" name="car" value="toyota" checked={formData.car.includes('toyota')} onChange={handleChange}/> Toyota
                    </label>
                    <label>
                        <input type="checkbox" name="car" value="nissan" checked={formData.car.includes('nissan')} onChange={handleChange}/> Nissan
                    </label>
                </div>

                <div className="button-row">
                    <button type="submit" onClick={submitChange}>Save Changes</button>
                </div>
            </div>
        </>
    );
}
