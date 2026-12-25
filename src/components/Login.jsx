
import '../styles/Auth.css'

function Login({ onSwitch }) {
    return (
        <div className="auth-container">
            <div className="auth-brand">
                <h1>TaskFlow</h1>

                <div className="brand-content">
                    <h2>Stay organized.<br />Get things done.</h2>
                    <p>
                        Manage your tasks, stay focused and make every day productive.
                    </p>
                </div>

                <p className="brand-footer">
                    © 2026 TaskFlow. All rights reserved.
                </p>
            </div>

            <div className="auth-form-section">
                <div className="auth-form">
                    <p className="form-label">WELCOME BACK</p>
                    <h2>Sign in to your account</h2>
                    <p className="form-description">
                        Enter your details to access your account.
                    </p>

                    <form>
                        <div className="form-group">
                            <label htmlFor="login-email">Email address</label>
                            <input
                                id="login-email"
                                type="email"
                                placeholder="you@example.com"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="login-password">Password</label>
                            <input
                                id="login-password"
                                type="password"
                                placeholder="Enter your password"
                            />
                        </div>

                        <div className="form-options">
                            <label className="remember-option">
                                <input type="checkbox" />
                                Remember me
                            </label>
                            <a href="#forgot-password">Forgot password?</a>
                        </div>

                        <button className="auth-button" type="button">
                            Sign in
                        </button>
                    </form>

                    <p className="auth-switch">
                        Don't have an account?
                        <button type="button" onClick={onSwitch}>
                            Sign up
                        </button>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Login
