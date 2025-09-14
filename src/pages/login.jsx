import React, { useState } from "react";
import { registerUser, loginUser } from "../utils/auth";

function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [message, setMessage] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    const login = e.target.login.value;
    const password = e.target.password.value;

    const result = loginUser({ login, password });
    if (result.success) {
      showToastMessage("Zalogowano pomyślnie!");
      window.location.href = "/";
    } else {
      showToastMessage(result.message);
    }
  };


  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);

  const showToastMessage = (msg) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000); // исчезает через 3 секунды
  };

  const handleRegister = (e) => {
    e.preventDefault();
    const surname = e.target.surname.value;
    const login = e.target.login.value;
    const password = e.target.password.value;

    const result = registerUser({ surname, login, password });
    if (result.success) {
      showToastMessage("Zarejestrowano pomyślnie!");
      setIsLogin(true);
    } else {
      showToastMessage(result.message);
    }
  };

  return (
    <section className="user">
      {showToast && <div className={`toast ${showToast ? "show" : ""}`}>{toastMessage}</div>}

      <div className="user_options-container">
        <div className="user_options-text">
          <div className="user_options-unregistered">
            <h2 className="user_unregistered-title">Nie masz konta?</h2>
            <p className="user_unregistered-text">Załóż konto w 5 minut</p>
            <button
              className="user_unregistered-signup"
              onClick={() => setIsLogin(false)}
            >
              Załóż
            </button>
          </div>

          <div className="user_options-registered">
            <h2 className="user_registered-title">Masz konto?</h2>
            <p className="user_registered-text">
              Zaloguj się na swoje konto Mazda i odkryj wszystkie możliwości usług Mazda
            </p>
            <button
              className="user_registered-login"
              onClick={() => setIsLogin(true)}
            >
              Zaloguj się
            </button>
          </div>
        </div>

        <div className={`user_options-forms ${isLogin ? "bounceRight" : "bounceLeft"}`}>
          {message && <p style={{ color: "red" }}>{message}</p>}

          {isLogin ? (
            <div className="user_forms-login">
              <h2 className="forms_title">Zaloguj się</h2>
              <form className="forms_form" onSubmit={handleLogin}>
                <fieldset className="forms_fieldset">
                  <div className="forms_field">
                    <input type="email" name="login" placeholder="Email" className="forms_field-input" required />
                  </div>
                  <div className="forms_field">
                    <input type="password" name="password" placeholder="Hasło" className="forms_field-input" required />
                  </div>
                </fieldset>
                <div className="forms_buttons">
                  <button type="button" className="forms_buttons-forgot">
                    Zapomniałeś hasła?
                  </button>
                  <input type="submit" value="Log In" className="forms_buttons-action" />
                </div>
              </form>
            </div>
          ) : (
            <div className="user_forms-signup">
              <h2 className="forms_title">Zarejestruj się</h2>
              <form className="forms_form" onSubmit={handleRegister}>
                <fieldset className="forms_fieldset">
                  <div className="forms_field">
                    <input type="text" name="surname" placeholder="Nazwisko" className="forms_field-input" required />
                  </div>
                  <div className="forms_field">
                    <input type="email" name="login" placeholder="Email" className="forms_field-input" required />
                  </div>
                  <div className="forms_field">
                    <input type="password" name="password" placeholder="Hasło" className="forms_field-input" required />
                  </div>
                </fieldset>
                <div className="forms_buttons">
                  <input type="submit" value="Zarejestruj się" className="forms_buttons-action" />
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Login;
