import { useState } from "react";

export default function Form() {
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        gender: '',
        skill: [],
        fruit: 'banana',
        comment: '' 
    })

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target

        if (type === 'checkbox') {
            setFormData(prev => ({...prev, [name]: checked? [...prev[name], value]: prev[name].filter(skill => skill !== value)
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

    const resetForm = () => {
        setFormData({
            username: '',
            password: '',
            gender: '',
            skill: [],
            fruit: 'banana',
            comment: '' 
        })
    }

    return (
        <div className="form-container">
            <form action="#" method="post" onSubmit={submitChange} onReset={resetForm}>
                <fieldset>
                    <legend>Login</legend>

                    <label className="label-block" htmlFor="username">
                        Username*
                    </label>
                    <input type="text" id="username" name="username" value={formData.username} onChange={handleChange}/>

                    <label className="label-block" htmlFor="password">
                        Password*
                    </label>
                    <input type="password" id="password" name="password" value={formData.password} onChange={handleChange}/>
                </fieldset>

                <fieldset>
                    <legend>Gender*</legend>

                    <div className="inline-group">
                        <label>
                            <input type="radio" name="gender" value="male" checked={formData.gender === 'male'} onChange={handleChange}/>
                            Male
                        </label>

                        <label>
                            <input type="radio" name="gender" value="female" checked={formData.gender === 'female'} onChange={handleChange}/>
                            Female
                        </label>
                    </div>
                </fieldset>

                <fieldset>
                    <legend>Programming Skill</legend>

                    <div className="inline-group">
                        <label>
                            <input type="checkbox" name="skill" value="java" checked={formData.skill.includes('java')} onChange={handleChange}/>
                            Java
                        </label>

                        <label>
                            <input type="checkbox" name="skill" value="cpp" checked={formData.skill.includes('cpp')} onChange={handleChange}/>
                            C++
                        </label>

                        <label>
                            <input type="checkbox" name="skill" value="csharp" checked={formData.skill.includes('csharp')} onChange={handleChange}/>
                            C#
                        </label>
                    </div>
                </fieldset>

                <fieldset>
                    <legend>Fruit</legend>

                    <label htmlFor="fruit">Choose a fruit: </label>

                    <select id="fruit" name="fruit" value={formData.fruit} onChange={handleChange}>
                        <option value="apple">Apple</option>
                        <option value="banana">Banana</option>
                        <option value="orange">Orange</option>
                    </select>
                </fieldset>

                <textarea
                    name="comment"
                    placeholder="Enter your comment here"
                    value={formData.comment}
                    onChange={handleChange}
                />

                <div className="button-group">
                    <input type="submit" value="SEND" />
                    <input type="reset" value="RESET" />
                </div>
            </form>
        </div>
    );
}
