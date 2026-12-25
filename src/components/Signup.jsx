
import '../styles/Auth.css'

function Signup({ onSwitch }) {
    return (
        <div className="auth-container">
            <div className="auth-brand">
                <h1>TaskFlow</h1>

                <div className="brand-content">
                    <h2>Make room for<br />great things.</h2>
                    <p>
                        Create an account and start organizing your day with confidence.
                    </p>
                </div>

                <p className="brand-footer">
                    © 2026 TaskFlow. All rights reserved.
                </p>
            </div>

            <div className="auth-form-section">
                <div className="auth-form">
                    <p className="form-label">GET STARTED</p>
                    <h2>Create your account</h2>
                    <p className="form-description">
                        Fill in your details to create your account.
                    </p>

                    <form>
                        <div className="form-group">
                            <label htmlFor="signup-name">Full name</label>
                            <input
                                id="signup-name"
                                type="text"
                                placeholder="Enter your full name"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="signup-email">Email address</label>
                            <input
                                id="signup-email"
                                type="email"
                                placeholder="you@example.com"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="signup-password">Password</label>
                            <input
                                id="signup-password"
                                type="password"
                                placeholder="Create a password"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="confirm-password">Confirm password</label>
                            <input
                                id="confirm-password"
                                type="password"
                                placeholder="Confirm your password"
                            />
                        </div>

                        <button className="auth-button" type="button">
                            Create account
                        </button>
                    </form>

                    <p className="auth-switch">
                        Already have an account?
                        <button type="button" onClick={onSwitch}>
                            Sign in
                        </button>
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Signup
