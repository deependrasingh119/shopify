class SessionsController < ApplicationController
  skip_before_action :verify_authenticity_token, only: [:create] # For API-only login

  def create
    # Placeholder login logic:
    # In a real application, you would:
    # 1. Look up a user by email.
    # 2. Authenticate the user's password (e.g., using bcrypt).
    # 3. If successful, issue a token (e.g., JWT) or set a session.
    # 4. If unsuccessful, return an error.

    email = params[:user][:email]
    password = params[:user][:password]

    if email == 'user@example.com' && password == 'password'
      render json: { success: true, message: 'Logged in successfully', user: { email: email }, token: 'fake-jwt-token' }, status: :ok
    else
      render json: { success: false, message: 'Invalid email or password' }, status: :unauthorized
    end
  end
end
