import React, { useState } from 'react';
import './App.css';

function App() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    education: '',
    experience: '',
    skills: '',
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="app">
      <h1>📄 Resume Builder</h1>

      <div className="container">
        <div className="form-section">
          <h2>Enter Details</h2>
          <input name="name" placeholder="Full Name" onChange={handleChange} />
          <input name="email" placeholder="Email" onChange={handleChange} />
          <input name="phone" placeholder="Phone" onChange={handleChange} />
          <textarea name="education" placeholder="Education (e.g. BSc in CS from XYZ)" onChange={handleChange} />
          <textarea name="experience" placeholder="Experience (e.g. 2 years at ABC Corp)" onChange={handleChange} />
          <input name="skills" placeholder="Skills (comma separated)" onChange={handleChange} />
        </div>

        <div className="preview-section">
          <h2>Live Preview</h2>
          <div className="resume">
            <h2>{form.name || '[Your Name]'}</h2>
            <p>{form.email} | {form.phone}</p>

            <h3>Education</h3>
            <p>{form.education}</p>

            <h3>Experience</h3>
            <p>{form.experience}</p>

            <h3>Skills</h3>
            <ul>
              {form.skills.split(',').filter(s => s.trim()).map((skill, index) => (
                <li key={index}>{skill.trim()}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
