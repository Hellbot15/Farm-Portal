import React, { useState } from "react";
import "../../Styles/forms.css";
import { useAuth } from "../../context/AuthContext";
import { useNavigate, useLocation } from "react-router-dom";
import { useI18n } from "../../i18n/i18n.jsx";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useI18n();
  const [form, setForm] = useState({ email: "", password: "", role: "farmer" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await login(form);
    const from = location.state?.from?.pathname || "/";
    navigate(from, { replace: true });
  };

  return (
    <div className="form-container">
      <h2>{t('login')}</h2>
      <form onSubmit={handleSubmit}>
        <input type="email" name="email" placeholder={t('email')} value={form.email} onChange={handleChange} required />
        <input type="password" name="password" placeholder={t('password')} value={form.password} onChange={handleChange} required />
        <select name="role" value={form.role} onChange={handleChange} required>
          <option value="farmer">Farmer</option>
          <option value="veterinarian">Veterinarian</option>
          <option value="regulator">Regulator</option>
        </select>
        <button type="submit">{t('signIn')}</button>
      </form>
    </div>
  );
}

export default Login;
